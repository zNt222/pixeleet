"use client";

import { useState, type FormEvent } from "react";
import { useWords } from "@/lib/i18n";
import { site } from "@/lib/site";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent" | "handed-off" | "failed";

const valid: Record<Field, (value: string) => boolean> = {
  name: Boolean,
  email: (v) => /^\S+@\S+\.\S+$/.test(v),
  message: Boolean,
};
const FIELDS: Field[] = ["name", "email", "message"];

/**
 * Works without a backend: it opens the visitor's email app with the message
 * filled in. Set `formEndpoint` in lib/site.ts to send it directly instead.
 */
export function ContactForm() {
  const words = useWords().contact;
  const problems: Record<Field, string> = { name: words.noName, email: words.noEmail, message: words.noMessage };
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (field: Field) => String(data.get(field) ?? "").trim();

    const found = Object.fromEntries(
      FIELDS.filter((field) => !valid[field](value(field))).map((field) => [field, true]),
    ) as Partial<Record<Field, boolean>>;
    setErrors(found);
    const first = FIELDS.find((field) => found[field]);
    if (first) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (!site.formEndpoint) {
      const subject = encodeURIComponent(`${site.name}: ${value("name")}`);
      const body = encodeURIComponent(`${value("message")}\n\n${value("name")}\n${value("email")}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("handed-off");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const props = (field: Field) => ({
    id: field,
    name: field,
    className: "field",
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onInput: () => errors[field] && setErrors((all) => ({ ...all, [field]: undefined })),
  });

  const label = (field: Field, text: string) => (
    <label htmlFor={field} className="mb-2 block font-mono text-[0.9375rem] text-ink">
      {text}
    </label>
  );
  const error = (field: Field) =>
    errors[field] && (
      <p id={`${field}-error`} className="mt-2 text-[0.9375rem] text-[#ff9ed6]">
        {problems[field]}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          {label("name", words.name)}
          <input type="text" autoComplete="name" {...props("name")} />
          {error("name")}
        </div>
        <div>
          {label("email", words.email)}
          <input type="email" autoComplete="email" {...props("email")} />
          {error("email")}
        </div>
      </div>
      <div>
        {label("message", words.message)}
        <textarea rows={7} {...props("message")} />
        {error("message")}
      </div>
      <button type="submit" disabled={status === "sending"} className="button">
        {status === "sending" ? words.sending : words.send}
      </button>
      <p role="status" className="min-h-7 text-ink">
        {status === "sent" && words.sent}
        {status === "handed-off" &&
          `${words.handed} ${site.email}`}
        {status === "failed" && `${words.failed} ${site.email}`}
      </p>
    </form>
  );
}
