/**
 * Contact form rules and messages, shared by the browser (instant feedback)
 * and the server action (the check that actually counts).
 */

export type ContactField = "name" | "email" | "message";

export const CONTACT_FIELDS: readonly ContactField[] = ["name", "email", "message"];

export interface ContactValues {
  name: string;
  email: string;
  message: string;
}

export type SendEmailResult =
  | { success: true }
  | { success: false; code: "validation"; error: string; field: ContactField }
  | { success: false; code: "delivery" | "unexpected" | "rate_limit"; error: string };

/** Longest value accepted for each field, in characters. */
export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 } as const;

/**
 * A field real visitors never see. Scripts that fill in every input give
 * themselves away by filling this one too.
 */
export const CONTACT_HONEYPOT_FIELD = "website";

export const CONTACT_MESSAGES = {
  success: "Your message has been sent successfully! I'll get back to you soon.",
  delivery: "Unable to send your message. Please try again.",
  unexpected: "Something went wrong. Please try again later.",
  rateLimit: "You've sent several messages in a short time. Please wait a few minutes and try again.",
  nameRequired: "Please enter your name.",
  emailRequired: "Please enter your email address.",
  emailInvalid: "Please enter a valid email address.",
  messageRequired: "Please enter your message.",
  nameTooLong: `Please keep your name to ${CONTACT_LIMITS.name} characters or fewer.`,
  emailTooLong: `Please keep your email address to ${CONTACT_LIMITS.email} characters or fewer.`,
  messageTooLong: `Please keep your message to ${CONTACT_LIMITS.message.toLocaleString("en-US")} characters or fewer.`,
} as const;

const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

/** Returns the first problem found, in the order the fields appear. */
export function validateContact(
  values: ContactValues
): { field: ContactField; error: string } | null {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) return { field: "name", error: CONTACT_MESSAGES.nameRequired };
  if (name.length > CONTACT_LIMITS.name) {
    return { field: "name", error: CONTACT_MESSAGES.nameTooLong };
  }

  if (!email) return { field: "email", error: CONTACT_MESSAGES.emailRequired };
  if (email.length > CONTACT_LIMITS.email) {
    return { field: "email", error: CONTACT_MESSAGES.emailTooLong };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { field: "email", error: CONTACT_MESSAGES.emailInvalid };
  }

  if (!message) {
    return { field: "message", error: CONTACT_MESSAGES.messageRequired };
  }
  if (message.length > CONTACT_LIMITS.message) {
    return { field: "message", error: CONTACT_MESSAGES.messageTooLong };
  }

  return null;
}
