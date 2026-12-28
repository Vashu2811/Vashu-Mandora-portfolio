"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { sendEmail } from "@/app/actions";
import {
  CONTACT_FIELDS,
  CONTACT_MESSAGES,
  validateContact,
  type ContactField,
  type ContactValues,
  type SendEmailResult,
} from "@/lib/contact";

export type ContactFormStatus = "idle" | "sending" | "sent";

export interface ContactToastData {
  /** Changes on every toast so a repeated message restarts its timer. */
  id: number;
  type: "success" | "error";
  title: string;
  message: string;
}

/** Longest the visitor is left waiting before the request is treated as failed. */
const REQUEST_TIMEOUT_MS = 30_000;
/** How long the button shows "Message Sent!" before it is ready again. */
const SENT_STATE_MS = 3_000;

const TOAST_TITLES = {
  success: "Message sent",
  validation: "Check your details",
  delivery: "Message not sent",
  unexpected: "Message not sent",
  rate_limit: "Please wait a moment",
} as const;

const EMPTY_DRAFT: ContactValues = { name: "", email: "", message: "" };

type Field = HTMLInputElement | HTMLTextAreaElement;

const fieldOf = (form: HTMLFormElement, name: ContactField) =>
  form.elements.namedItem(name) as Field | null;

function markInvalid(form: HTMLFormElement, name: ContactField) {
  const field = fieldOf(form, name);
  if (!field) return;

  field.setAttribute("aria-invalid", "true");
  field.addEventListener("input", () => field.removeAttribute("aria-invalid"), {
    once: true,
  });
  field.focus();
}

function clearInvalid(form: HTMLFormElement) {
  form
    .querySelectorAll("[aria-invalid]")
    .forEach((field) => field.removeAttribute("aria-invalid"));
}

/**
 * Submission lifecycle for the contact form: validation, one request at a
 * time, a loading state that always ends, and one toast per outcome.
 *
 * The page renders a different form element on phones and on larger screens,
 * so crossing that width (rotating a phone) replaces the form. The hook keeps
 * a copy of what has been typed and puts it back into the new form.
 */
export function useContactForm() {
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [toast, setToast] = useState<ContactToastData | null>(null);

  // A ref, not state: it must block a second submit that arrives before React
  // has re-rendered the disabled button.
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const toastIdRef = useRef(0);
  const sentTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const draftRef = useRef<ContactValues>({ ...EMPTY_DRAFT });
  const currentFormRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearTimeout(sentTimerRef.current);
    };
  }, []);

  const showToast = useCallback((type: ContactToastData["type"], title: string, message: string) => {
    toastIdRef.current += 1;
    // One slot: a new toast replaces the current one instead of stacking.
    setToast({ id: toastIdRef.current, type, title, message });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  /** Ref for whichever form is on screen; refills it from the draft. */
  const formRef = useCallback((form: HTMLFormElement | null) => {
    currentFormRef.current = form;
    if (!form) return;

    for (const name of CONTACT_FIELDS) {
      const field = fieldOf(form, name);
      if (field && !field.value && draftRef.current[name]) {
        field.value = draftRef.current[name];
      }
    }
  }, []);

  /** Attached to the form: input events bubble up from its fields. */
  const handleInput = useCallback((event: FormEvent<HTMLFormElement>) => {
    const field = event.target as Field;
    if ((CONTACT_FIELDS as readonly string[]).includes(field.name)) {
      draftRef.current[field.name as ContactField] = field.value;
    }
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (busyRef.current) return;

      const form = event.currentTarget;
      const data = new FormData(form);
      clearInvalid(form);

      const problem = validateContact({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        message: String(data.get("message") ?? ""),
      });

      if (problem) {
        markInvalid(form, problem.field);
        showToast("error", TOAST_TITLES.validation, problem.error);
        return;
      }

      busyRef.current = true;
      setStatus("sending");

      let result: SendEmailResult;
      let timeout: ReturnType<typeof setTimeout> | undefined;

      try {
        const response = await Promise.race([
          sendEmail(data),
          new Promise<never>((_, reject) => {
            timeout = setTimeout(
              () => reject(new Error("Contact request timed out")),
              REQUEST_TIMEOUT_MS
            );
          }),
        ]);

        // A reply that is not the expected shape (a redeploy mid-request, a
        // proxy error page) is a failure, not a success.
        result =
          response && typeof response.success === "boolean"
            ? response
            : { success: false, code: "unexpected", error: CONTACT_MESSAGES.unexpected };
      } catch {
        // Offline, the server unreachable, the action threw, or the timeout.
        result = { success: false, code: "unexpected", error: CONTACT_MESSAGES.unexpected };
      } finally {
        clearTimeout(timeout);
      }

      if (!mountedRef.current) {
        busyRef.current = false;
        return;
      }

      if (result.success) {
        draftRef.current = { ...EMPTY_DRAFT };
        form.reset();
        // The layout may have changed while the request was in flight.
        if (currentFormRef.current !== form) currentFormRef.current?.reset();
        setStatus("sent");
        showToast("success", TOAST_TITLES.success, CONTACT_MESSAGES.success);
        sentTimerRef.current = setTimeout(() => {
          busyRef.current = false;
          setStatus("idle");
        }, SENT_STATE_MS);
        return;
      }

      // Failure: the fields keep what the visitor typed, ready for a retry.
      busyRef.current = false;
      setStatus("idle");
      if (result.code === "validation") markInvalid(form, result.field);
      showToast("error", TOAST_TITLES[result.code], result.error);
    },
    [showToast]
  );

  return { status, toast, dismissToast, handleSubmit, handleInput, formRef };
}
