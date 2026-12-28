"use client";

import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { Window } from "@/components/window";
import { useWords } from "@/lib/i18n";
import { socials } from "@/lib/site";

export function Contact() {
  const { contact } = useWords();
  return (
    <Window
      icon="letter"
      label={contact.window}
      picture="letter"
      title={contact.title}
      intro={contact.intro}
      index={
        <section aria-labelledby="elsewhere">
          <h2 id="elsewhere" className="px-4 pb-2 font-bold md:px-5">
            {contact.find}
          </h2>
          <ul className="border-b border-black">
            {socials.map((social) => (
              <li key={social.key} className="border-t border-black">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 px-4 py-2.5 leading-tight hover:bg-black hover:text-white focus-visible:-outline-offset-2 focus-visible:outline-black md:px-5"
                >
                  <Icon name={social.icon} className="size-7" />
                  <span>
                    <span className="block font-bold">{social.label}</span>
                    <span className="block text-[1rem]">{contact.notes[social.key]}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      }
    >
      <ContactForm />
    </Window>
  );
}
