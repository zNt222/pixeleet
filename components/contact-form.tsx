"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icon";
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
    className: "w-full bg-white px-4 py-3 text-[1.125rem] text-black outline-none focus:bg-[#e9ffe6] aria-invalid:bg-[#ffe3f3]",
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onInput: () => errors[field] && setErrors((all) => ({ ...all, [field]: undefined })),
  });
  const error = (field: Field) =>
    errors[field] && (
      <p id={`${field}-error`} className="bg-[#ffe3f3] px-4 pb-2.5 leading-snug font-semibold text-[#a3005f]">
        {problems[field]}
      </p>
    );
  const line = "grid border-b border-black sm:grid-cols-[8rem_minmax(0,1fr)]";
  const label = "bg-[#e4e4e4] px-4 font-bold max-sm:pt-2 max-sm:pb-1 sm:border-r sm:border-black sm:py-3";

  // Laid out like a message in an email program: who, then what, then the button.
  return (
    <form onSubmit={submit} noValidate className="flex flex-col max-lg:border-y max-lg:border-black lg:min-h-0 lg:flex-1">
      <div className={line}>
        <label htmlFor="name" className={label}>
          {words.name}
        </label>
        <div>
          <input type="text" autoComplete="name" {...props("name")} />
          {error("name")}
        </div>
      </div>
      <div className={line}>
        <label htmlFor="email" className={label}>
          {words.email}
        </label>
        <div>
          <input type="email" autoComplete="email" {...props("email")} />
          {error("email")}
        </div>
      </div>
      <div className="flex flex-1 flex-col md:grid md:grid-cols-[8rem_minmax(0,1fr)]">
        <label htmlFor="message" className={label}>
          {words.message}
        </label>
        <div className="flex min-h-60 flex-1 flex-col">
          <textarea {...props("message")} className={`${props("message").className} flex-1 resize-none leading-normal`} />
          {error("message")}
        </div>
      </div>
      <div className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 border-t border-black bg-chrome px-2 py-1.5">
        <button type="submit" disabled={status === "sending"} className="button">
          <Icon name="letter" className="size-5" />
          {status === "sending" ? words.sending : words.send}
        </button>
        <p role="status" className="min-w-0 flex-1 leading-tight max-sm:basis-full empty:hidden">
          {status === "sent" && words.sent}
          {status === "handed-off" && `${words.handed} ${site.email}`}
          {status === "failed" && `${words.failed} ${site.email}`}
        </p>
      </div>
    </form>
  );
}
