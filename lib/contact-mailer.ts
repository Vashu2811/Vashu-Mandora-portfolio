/**
 * Delivers a contact form message to the site owner. Server only.
 *
 * Two ways out, chosen by which settings are present:
 *
 *  1. RESEND_API_KEY: the Resend API, over HTTPS. This is the one that works
 *     on hosts that block outbound SMTP, such as Render's free web services
 *     (ports 465 and 587 are closed there, so Gmail SMTP times out).
 *  2. EMAIL_USER + EMAIL_PASS: Gmail SMTP with a Google app password. Works
 *     locally and on hosts that allow SMTP.
 *
 * RECEIVER_EMAIL is where the message goes in both cases. With Resend and no
 * verified domain, that must be the address the Resend account was opened
 * with, and the sender stays onboarding@resend.dev; set RESEND_FROM once a
 * domain has been verified.
 */
import nodemailer from "nodemailer";

export interface ContactMail {
  name: string;
  email: string;
  message: string;
}

/** `reason` is for the server log, never for the visitor. */
export type MailOutcome = { ok: true } | { ok: false; reason: string };

type MailEnv = Record<string, string | undefined>;

const FALLBACK_RECEIVER = "mandoravashu57@gmail.com";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RESEND_DEFAULT_FROM = "New Message from Portfolio Contact <onboarding@resend.dev>";
/** Fail in seconds rather than leaving the visitor on a spinner. */
const REQUEST_TIMEOUT_MS = 15_000;

/** SMTP errors that mean the connection itself could not be made. */
const UNREACHABLE = new Set(["ETIMEDOUT", "ECONNECTION", "ESOCKET", "ECONNREFUSED", "EDNS"]);

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function compose({ name, email, message }: ContactMail) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const receivedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  return {
    subject: `New Message from Portfolio Contact from ${name}`,
    text: `New Portfolio Contact\n\nName: ${name}\nEmail: ${email}\nReceived: ${receivedAt}\n\nMessage:\n${message}\n`,
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Inquiry</title>
</head>
<body style="margin:0;padding:0;background-color:#0f1112;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#dedbd7;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0f1112;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#181a1b;border:1px solid #2c2f33;border-radius:16px;overflow:hidden;">
          <!-- Top Accent Bar -->
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#C89258,#EFBE8A,#F7D7B2);"></td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 20px 32px;border-bottom:1px solid #26292c;">
              <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:rgba(239,190,138,0.12);border:1px solid rgba(239,190,138,0.35);color:#EFBE8A;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;">
                Portfolio Inquiry
              </span>
              <h1 style="margin:14px 0 4px 0;font-size:22px;line-height:1.3;font-weight:700;color:#ffffff;">
                New message from ${safeName}
              </h1>
              <p style="margin:0;font-size:13px;color:#9ca3af;">
                Received ${escapeHtml(receivedAt)} IST
              </p>
            </td>
          </tr>

          <!-- Sender Info Card -->
          <tr>
            <td style="padding:24px 32px 0 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#202325;border:1px solid #2d3136;border-radius:12px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-bottom:10px;width:90px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.8px;">
                          Sender
                        </td>
                        <td style="padding-bottom:10px;font-size:14px;font-weight:600;color:#ffffff;">
                          ${safeName}
                        </td>
                      </tr>
                      <tr>
                        <td style="width:90px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.8px;">
                          Email
                        </td>
                        <td style="font-size:14px;">
                          <a href="mailto:${safeEmail}" style="color:#EFBE8A;text-decoration:none;font-weight:600;">
                            ${safeEmail}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding:20px 32px 24px 32px;">
              <p style="margin:0 0 10px 0;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.8px;">
                Message
              </p>
              <div style="background-color:#131516;border-left:3px solid #EFBE8A;border-radius:0 10px 10px 0;padding:18px 20px;font-size:15px;line-height:1.65;color:#dedbd7;">
                ${safeMessage}
              </div>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td style="padding:4px 32px 30px 32px;">
              <a href="mailto:${safeEmail}?subject=Re%3A%20Portfolio%20Inquiry" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#EFBE8A;color:#181a1b;font-size:14px;font-weight:700;text-decoration:none;">
                Reply to ${safeName} &rarr;
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 32px;background-color:#141617;border-top:1px solid #26292c;font-size:12px;color:#6b7280;text-align:center;">
              Sent via <span style="color:#EFBE8A;font-weight:600;">Vashu Mandora Portfolio</span> Contact Form
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  };
}

async function sendWithResend(
  mail: ContactMail,
  apiKey: string,
  receiver: string,
  from: string
): Promise<MailOutcome> {
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      // The visitor goes in Reply-To: the sender has to be an address the
      // mail service is allowed to send as.
      body: JSON.stringify({ from, to: [receiver], reply_to: mail.email, ...compose(mail) }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (response.ok) return { ok: true };

    let detail = "";
    try {
      const body = (await response.json()) as { message?: string; name?: string };
      detail = body.message ?? body.name ?? "";
    } catch {
      // No readable body: the status is all there is.
    }

    const hint =
      response.status === 401
        ? " RESEND_API_KEY is missing, mistyped or revoked."
        : response.status === 403
          ? " Without a verified domain, Resend only delivers to the address the account was opened with: RECEIVER_EMAIL must be that address, and RESEND_FROM must be left unset."
          : "";
    return { ok: false, reason: `Resend answered ${response.status}: ${detail || "no detail"}.${hint}` };
  } catch (error) {
    const { name, message } = error as { name?: string; message?: string };
    return {
      ok: false,
      reason:
        name === "TimeoutError"
          ? `Resend did not answer within ${REQUEST_TIMEOUT_MS / 1000}s.`
          : `Could not reach Resend: ${message ?? "unknown error"}.`,
    };
  }
}

async function sendWithGmail(
  mail: ContactMail,
  user: string,
  pass: string,
  receiver: string
): Promise<MailOutcome> {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });

    const info = await transporter.sendMail({
      // Gmail only sends as the signed-in account, so the visitor goes in
      // the display name and in Reply-To.
      from: { name: mail.name, address: user },
      replyTo: { name: mail.name, address: mail.email },
      to: receiver,
      ...compose(mail),
    });

    if (!info.accepted?.length) {
      return { ok: false, reason: `Gmail did not accept the message for delivery: ${info.response}` };
    }
    return { ok: true };
  } catch (error) {
    // Only the code and message: the full error object can carry the
    // transport configuration.
    const { code, message } = error as { code?: string; message?: string };

    if (code === "EAUTH") {
      return {
        ok: false,
        reason:
          "Gmail rejected EMAIL_USER / EMAIL_PASS. EMAIL_PASS must be a 16-letter Google app password for that account (https://myaccount.google.com/apppasswords, needs 2-Step Verification), not the normal account password. App passwords stop working when the account password changes.",
      };
    }
    if (code && UNREACHABLE.has(code)) {
      return {
        ok: false,
        reason: `Could not connect to Gmail SMTP (${code}: ${message}). Some hosts block outbound SMTP: Render's free web services close ports 465 and 587. Set RESEND_API_KEY to send over HTTPS instead.`,
      };
    }
    return { ok: false, reason: `Error sending email: ${code ?? "UNKNOWN"} ${message ?? ""}` };
  }
}

export async function deliverContactMail(
  mail: ContactMail,
  env: MailEnv = process.env
): Promise<MailOutcome> {
  const receiver = env.RECEIVER_EMAIL?.trim() || FALLBACK_RECEIVER;

  const apiKey = env.RESEND_API_KEY?.trim();
  if (apiKey) {
    return sendWithResend(mail, apiKey, receiver, env.RESEND_FROM?.trim() || RESEND_DEFAULT_FROM);
  }

  const user = env.EMAIL_USER?.trim();
  // A Google app password is 16 letters. Google displays it in groups of
  // four, and it often gets saved with the spaces (or with hyphens) between
  // the groups; neither is part of the password, and Gmail rejects hyphens.
  const pass = env.EMAIL_PASS?.replace(/[\s-]+/g, "");
  if (user && pass) return sendWithGmail(mail, user, pass, receiver);

  return {
    ok: false,
    reason:
      "No mail settings found. Set RESEND_API_KEY, or EMAIL_USER and EMAIL_PASS together (in .env locally, and in the hosting provider's environment variables in production). No email was sent.",
  };
}
