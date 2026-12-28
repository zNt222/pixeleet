"use client";

import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { Window } from "@/components/window";
import { useWords } from "@/lib/i18n";
import { socials } from "@/lib/site";

export function Contact() {
  const { contact } = useWords();
  return (
    <Window icon="letter" label={contact.window}>
      <h1 className="text-[clamp(1.875rem,5vw,3rem)] leading-tight font-normal tracking-[-0.055em]">{contact.title}</h1>
      <p className="mt-3 max-w-[36rem] text-[1.125rem] leading-relaxed text-pretty">{contact.intro}</p>
      <div className="mt-9 grid gap-12 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-12">
        <ContactForm />
        <section aria-labelledby="elsewhere">
          <h2 id="elsewhere" className="text-[1rem] font-medium">
            {contact.find}
          </h2>
          <ul className="mt-3 border-t border-line">
            {socials.map((social) => (
              <li key={social.key} className="border-b border-line">
                <a href={social.href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 px-2 py-3 hover:bg-title hover:text-white focus-visible:-outline-offset-2">
                  <Icon name={social.icon} className="size-6 text-lit group-hover:text-white" />
                  <span>
                    <span className="block font-mono leading-snug text-ink group-hover:text-white">{social.label}</span>
                    <span className="block text-[0.9375rem] leading-snug">{contact.notes[social.key]}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Window>
  );
}
