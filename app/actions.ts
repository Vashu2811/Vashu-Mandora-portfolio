'use server';

import nodemailer from 'nodemailer';
import { headers } from 'next/headers';
import {
  CONTACT_HONEYPOT_FIELD,
  CONTACT_MESSAGES,
  validateContact,
  type SendEmailResult,
} from '@/lib/contact';
import { takeContactSlot } from '@/lib/contact-rate-limit';

const FALLBACK_RECEIVER = 'mandoravashu57@gmail.com';

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Header values must stay on one line. */
const singleLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

/** The visitor's address as the host reports it; one shared bucket if it is unknown. */
async function clientKey() {
  const requestHeaders = await headers();
  return (
    requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    requestHeaders.get('x-real-ip')?.trim() ||
    'unknown'
  );
}

const deliveryFailure: SendEmailResult = {
  success: false,
  code: 'delivery',
  error: CONTACT_MESSAGES.delivery,
};

export async function sendEmail(formData: FormData): Promise<SendEmailResult> {
  try {
    const name = singleLine(String(formData.get('name') ?? ''));
    const email = singleLine(String(formData.get('email') ?? ''));
    const message = String(formData.get('message') ?? '').trim();

    // A filled hidden field means a script, not a person. It is told the
    // message went through so it has no reason to adapt, and nothing is sent.
    if (String(formData.get(CONTACT_HONEYPOT_FIELD) ?? '').trim()) {
      console.warn('[contact] Dropped a submission that filled the hidden field.');
      return { success: true };
    }

    const problem = validateContact({ name, email, message });
    if (problem) {
      return { success: false, code: 'validation', ...problem };
    }

    const slot = takeContactSlot(await clientKey());
    if (!slot.allowed) {
      console.warn(
        `[contact] Send limit reached; next attempt allowed in ${Math.ceil(slot.retryAfterMs / 1000)}s.`
      );
      return { success: false, code: 'rate_limit', error: CONTACT_MESSAGES.rateLimit };
    }

    const user = process.env.EMAIL_USER?.trim();
    // A Google app password is 16 letters. Google displays it in groups of
    // four, and it often gets saved with the spaces (or with hyphens) between
    // the groups; neither is part of the password, and Gmail rejects hyphens.
    const pass = process.env.EMAIL_PASS?.replace(/[\s-]+/g, '');
    const receiver = process.env.RECEIVER_EMAIL?.trim() || FALLBACK_RECEIVER;

    if (!user || !pass) {
      console.error(
        '[contact] EMAIL_USER and EMAIL_PASS must both be set (in .env locally, and in the hosting provider\'s environment variables in production). No email was sent.'
      );
      return deliveryFailure;
    }

    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass },
        // Fail in seconds rather than leaving the visitor on a spinner.
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      });

      const info = await transporter.sendMail({
        // Gmail only sends as the signed-in account, so the visitor goes in
        // the display name and in Reply-To.
        from: { name, address: user },
        replyTo: { name, address: email },
        to: receiver,
        subject: `New Portfolio Contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}\n`,
        html: `
<h3>New Contact Form Submission</h3>
<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Message:</strong></p>
<p>${escapeHtml(message).replace(/\r?\n/g, '<br>')}</p>
        `,
      });

      if (!info.accepted?.length) {
        console.error('[contact] Gmail did not accept the message for delivery:', info.response);
        return deliveryFailure;
      }

      return { success: true };
    } catch (error) {
      const { code, message: detail } = error as { code?: string; message?: string };

      if (code === 'EAUTH') {
        console.error(
          '[contact] Gmail rejected EMAIL_USER / EMAIL_PASS. EMAIL_PASS must be a 16-letter Google app password for that account (https://myaccount.google.com/apppasswords, needs 2-Step Verification), not the normal account password. App passwords stop working when the account password changes.'
        );
      } else {
        // Only the code and message: the full error object can carry the
        // transport configuration.
        console.error('[contact] Error sending email:', code ?? 'UNKNOWN', detail);
      }

      return deliveryFailure;
    }
  } catch (error) {
    console.error('[contact] Unexpected error:', error instanceof Error ? error.message : error);
    return { success: false, code: 'unexpected', error: CONTACT_MESSAGES.unexpected };
  }
}
