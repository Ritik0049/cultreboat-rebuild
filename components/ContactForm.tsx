"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactState } from "@/app/contact/actions";

const initialState: ContactState = { status: "idle" };
const serviceOptions = ["Design", "PR", "Social", "Not sure yet"];

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  defaultValue?: string;
  autoComplete?: string;
  multiline?: boolean;
};

// One reusable field: visible label, hint, error, all linked for screen readers
function Field({ label, name, type = "text", required, hint, error, defaultValue, autoComplete, multiline }: FieldProps) {
  const id = `field-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const inputClass = `w-full rounded-xl border-[1.5px] bg-paper px-4 py-3 text-base outline-none transition-colors focus:border-navy focus:bg-white ${
    error ? "border-red-700 bg-white" : "border-transparent hover:border-ink/15"
  }`;
  const shared = {
    id,
    name,
    required,
    defaultValue,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };

  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {label}{" "}
        {required ? (
          <span className="text-accent" aria-hidden="true">*</span>
        ) : (
          <span className="font-medium text-muted">(optional)</span>
        )}
      </label>
      {multiline ? (
        <textarea {...shared} rows={6} className={`${inputClass} min-h-40 resize-y`} />
      ) : (
        <input {...shared} type={type} className={inputClass} />
      )}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // After a failed submit, move focus to the first field with an error
  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="py-8 text-center">
        <div aria-hidden="true" className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-green-100 text-2xl text-green-800">✓</div>
        <h2 ref={successRef} tabIndex={-1} className="mb-3 text-3xl outline-none">
          Thanks, {state.firstName}. Your message is in.
        </h2>
        <p className="mx-auto mb-6 max-w-md text-muted">We read every message and will get back to you soon.</p>
        <Link href="/about" className="btn btn-outline">Back to About</Link>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form ref={formRef} action={formAction} noValidate>
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required autoComplete="name" defaultValue={v.name} error={e.name} />
        <Field label="Email" name="email" type="email" required autoComplete="email" defaultValue={v.email} error={e.email} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" hint="With country code, e.g. +91" defaultValue={v.phone} error={e.phone} />
        <Field label="Brand name or website" name="website" autoComplete="organization" defaultValue={v.website} />
      </div>

      <fieldset className="mb-5">
        <legend className="mb-2 font-bold">
          What do you need? <span className="font-medium text-muted">(pick any)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((opt) => (
            <label key={opt} className="cursor-pointer">
              <input
                type="checkbox"
                name="services"
                value={opt}
                defaultChecked={state.services?.includes(opt)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-ink/15 px-4 font-semibold transition-colors hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-checked:before:mr-1.5 peer-checked:before:content-['✓'] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                {opt}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field
        label="Tell us about your project"
        name="message"
        required
        multiline
        hint="What's the brand, what do you need, and any timelines."
        defaultValue={v.message}
        error={e.message}
      />

      {/* Honeypot, hidden from people and screen readers */}
      <div className="hidden" aria-hidden="true">
        <label>Leave this empty <input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:cursor-wait disabled:opacity-60">
          {pending ? "Sending..." : <>Send message <span aria-hidden="true">→</span></>}
        </button>
        <p className="text-sm text-muted">We only use your details to reply to you.</p>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 font-semibold text-red-700">{state.message}</p>
      )}
    </form>
  );
}