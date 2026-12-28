"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, CircleAlert, CircleCheck, LoaderCircle, X } from "lucide-react";
import type { ContactFormStatus, ContactToastData } from "@/hooks/use-contact-form";
import { CONTACT_HONEYPOT_FIELD } from "@/lib/contact";

const TOAST_DURATION_MS = { success: 5000, error: 6500 } as const;

const noopSubscribe = () => () => {};

/**
 * A field kept off screen and out of the tab order. People never fill it;
 * form-filling scripts do, and the server drops those submissions.
 */
export function ContactHoneypot() {
  return (
    <div className="contact-hp" aria-hidden="true">
      <label>
        Leave this field empty
        <input type="text" name={CONTACT_HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

const SUBMIT_STATES = [
  { status: "idle", text: "Send Message", icon: null },
  {
    status: "sending",
    text: "Sending...",
    icon: <LoaderCircle className="contact-submit-spinner" size={20} aria-hidden="true" />,
  },
  { status: "sent", text: "Message Sent!", icon: <Check size={20} strokeWidth={3} aria-hidden="true" /> },
] as const;

/**
 * Label for the submit button. Every state is laid out in the same grid cell
 * and only the current one is visible, so the button keeps one size.
 */
export function ContactSubmitLabel({ status }: { status: ContactFormStatus }) {
  return (
    <span className="contact-submit-label">
      {SUBMIT_STATES.map((state) => (
        <span
          key={state.status}
          className="contact-submit-state"
          data-active={state.status === status || undefined}
          aria-hidden={state.status !== status}
        >
          {state.icon}
          <span>{state.text}</span>
        </span>
      ))}
    </span>
  );
}

/**
 * One toast at a time, fixed under the header. It leaves on its own, waits
 * while the pointer is over it, and can be closed by hand.
 */
export function ContactToast({
  toast,
  onDismiss,
}: {
  toast: ContactToastData | null;
  onDismiss: () => void;
}) {
  const reduceMotion = useReducedMotion();
  // Holds the id of the toast the pointer is over, so a pause never carries
  // over to the next toast.
  const [pausedId, setPausedId] = useState<number | null>(null);
  // The portal needs document.body, which the server render does not have.
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const toastId = toast?.id;
  const paused = toastId !== undefined && pausedId === toastId;
  const duration = toast ? TOAST_DURATION_MS[toast.type] : 0;

  useEffect(() => {
    if (toastId === undefined || paused) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [toastId, paused, duration, onDismiss]);

  if (!isClient) return null;

  return createPortal(
    <div className="contact-toast-viewport">
      <AnimatePresence mode="wait" initial={false}>
        {toast && (
          <motion.div
            // Keyed by content: the same message again restarts the timer
            // without a second toast sliding in.
            key={`${toast.type}:${toast.message}`}
            className="contact-toast"
            data-type={toast.type}
            role={toast.type === "error" ? "alert" : "status"}
            aria-live={toast.type === "error" ? "assertive" : "polite"}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.97 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onPointerEnter={() => setPausedId(toast.id)}
            onPointerLeave={() => setPausedId(null)}
          >
            <span className="contact-toast-icon" aria-hidden="true">
              {toast.type === "success" ? <CircleCheck size={20} /> : <CircleAlert size={20} />}
            </span>

            <div className="contact-toast-body">
              <p className="contact-toast-title">{toast.title}</p>
              <p className="contact-toast-message">{toast.message}</p>
            </div>

            <button
              type="button"
              className="contact-toast-close"
              aria-label="Dismiss notification"
              onClick={onDismiss}
            >
              <X size={16} aria-hidden="true" />
            </button>

            <span
              // Restarts with the timer: on a new toast and after a pause.
              key={`${toast.id}:${paused ? "paused" : "running"}`}
              className="contact-toast-progress"
              data-paused={paused || undefined}
              style={{ animationDuration: `${duration}ms` }}
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
}
