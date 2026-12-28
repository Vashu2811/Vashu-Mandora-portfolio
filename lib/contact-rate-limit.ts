/**
 * Send limits for the contact form. Server only.
 *
 * The counts live in this server process's memory. That is enough to stop one
 * visitor or script hammering the form, but on a host that runs several
 * instances each keeps its own count, so treat the limits as approximate. A
 * hard guarantee needs a shared store (Redis or similar).
 */

/** Per visitor: at most this many send attempts ... */
const CLIENT_MAX = 3;
/** ... in this long. */
const CLIENT_WINDOW_MS = 10 * 60_000;

/** Across all visitors, so a spread-out flood cannot fill the inbox either. */
const GLOBAL_MAX = 30;
const GLOBAL_WINDOW_MS = 60 * 60_000;

/** Above this many tracked visitors, entries with no recent attempt are dropped. */
const MAX_TRACKED_CLIENTS = 5_000;

const clientAttempts = new Map<string, number[]>();
let globalAttempts: number[] = [];

export type ContactSlot = { allowed: true } | { allowed: false; retryAfterMs: number };

/**
 * Records one send attempt for this visitor if they are within the limits.
 * Attempts that fail still count: a broken mail setup must not turn retries
 * into a stream of rejected logins.
 */
export function takeContactSlot(client: string, now: number = Date.now()): ContactSlot {
  globalAttempts = globalAttempts.filter((at) => now - at < GLOBAL_WINDOW_MS);
  const recent = (clientAttempts.get(client) ?? []).filter(
    (at) => now - at < CLIENT_WINDOW_MS
  );

  if (recent.length >= CLIENT_MAX) {
    clientAttempts.set(client, recent);
    return { allowed: false, retryAfterMs: recent[0] + CLIENT_WINDOW_MS - now };
  }

  if (globalAttempts.length >= GLOBAL_MAX) {
    return { allowed: false, retryAfterMs: globalAttempts[0] + GLOBAL_WINDOW_MS - now };
  }

  recent.push(now);
  clientAttempts.set(client, recent);
  globalAttempts.push(now);

  if (clientAttempts.size > MAX_TRACKED_CLIENTS) {
    for (const [key, attempts] of clientAttempts) {
      if (now - attempts[attempts.length - 1] >= CLIENT_WINDOW_MS) clientAttempts.delete(key);
    }
  }

  return { allowed: true };
}
