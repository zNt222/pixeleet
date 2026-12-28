"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent" | "handed-off" | "failed";

const check: Record<Field, (value: string) => string> = {
  name: (v) => (v ? "" : "Enter a name, or a handle."),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? "" : "Enter an email address we can reply to, like you@example.com."),
  message: (v) => (v ? "" : "Write a message before sending."),
};
const FIELDS: Field[] = ["name", "email", "message"];

/**
 * Works without a backend: it opens the visitor's email app with the message
 * filled in. Set `formEndpoint` in lib/site.ts to send it directly instead.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (field: Field) => String(data.get(field) ?? "").trim();

    const found = Object.fromEntries(
      FIELDS.map((field) => [field, check[field](value(field))]).filter(([, error]) => error),
    ) as Partial<Record<Field, string>>;
    setErrors(found);
    const first = FIELDS.find((field) => found[field]);
    if (first) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (!site.formEndpoint) {
      const subject = encodeURIComponent(`A note from ${value("name")}`);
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
      <p id={`${field}-error`} className="mt-2 text-[0.9375rem] text-[#ffa08c]">
        {errors[field]}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          {label("name", "Name")}
          <input type="text" autoComplete="name" {...props("name")} />
          {error("name")}
        </div>
        <div>
          {label("email", "Email")}
          <input type="email" autoComplete="email" {...props("email")} />
          {error("email")}
        </div>
      </div>
      <div>
        {label("message", "Message")}
        <textarea rows={7} {...props("message")} />
        {error("message")}
      </div>
      <button type="submit" disabled={status === "sending"} className="button border-signal! text-signal hover:text-white">
        {status === "sending" ? "Sending message" : "Send message"}
      </button>
      <p role="status" className="min-h-7 text-ink">
        {status === "sent" && "Message sent. We will write back."}
        {status === "handed-off" &&
          `Your email app should now have the message ready to send. If nothing opened, write to ${site.email}.`}
        {status === "failed" && `The message did not go through. Try again, or write to ${site.email}.`}
      </p>
    </form>
  );
}
