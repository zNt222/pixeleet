import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Window } from "@/components/window";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to The Pixeleet Society.",
};

export default function ContactPage() {
  return (
    <Window icon="letter" label="New message">
      <h1 className="text-[clamp(1.875rem,5vw,3rem)] leading-tight font-normal tracking-[-0.055em]">Write to us</h1>
      <p className="mt-4 max-w-[36rem] text-[1.125rem] leading-relaxed text-pretty">
        A question, a memory, a game we should all be playing. Say hello.
      </p>
      <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-14">
        <ContactForm />
        <section aria-labelledby="elsewhere">
          <h2 id="elsewhere" className="text-[1rem] font-medium">
            Find us on
          </h2>
          <ul className="mt-3 border-t border-line">
            {site.socials.map((social) => (
              <li key={social.label} className="border-b border-line">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex justify-between gap-4 px-2 py-3 hover:bg-title hover:text-white"
                >
                  <span className="font-mono text-ink group-hover:text-white">{social.label}</span>
                  <span className="text-[0.9375rem]">{social.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Window>
  );
}
