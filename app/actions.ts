'use server';

import { headers } from 'next/headers';
import {
  CONTACT_HONEYPOT_FIELD,
  CONTACT_MESSAGES,
  validateContact,
  type SendEmailResult,
} from '@/lib/contact';
import { takeContactSlot } from '@/lib/contact-rate-limit';
import { deliverContactMail } from '@/lib/contact-mailer';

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

    // Over HTTPS when RESEND_API_KEY is set, otherwise Gmail SMTP.
    const outcome = await deliverContactMail({ name, email, message });
    if (!outcome.ok) {
      console.error(`[contact] ${outcome.reason}`);
      return deliveryFailure;
    }

    return { success: true };
  } catch (error) {
    console.error('[contact] Unexpected error:', error instanceof Error ? error.message : error);
    return { success: false, code: 'unexpected', error: CONTACT_MESSAGES.unexpected };
  }
}
