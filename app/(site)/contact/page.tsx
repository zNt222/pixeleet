import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageTitle } from "@/components/page-title";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the society, or find us elsewhere.",
};

export default function ContactPage() {
  return (
    <div className="shell">
      <PageTitle title="Write to us">
        A bug, a question, a game you think we should play. Short messages are welcome, and so are long ones.
      </PageTitle>

      <div className="grid gap-16 border-t border-line pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-16">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <section aria-labelledby="elsewhere" className="lg:col-span-4 lg:col-start-9">
          <h2 id="elsewhere" className="font-mono text-[1.0625rem] font-medium">
            Elsewhere
          </h2>
          <ul className="mt-5 border-t border-line">
            {site.socials.map((social) => (
              <li key={social.label} className="border-b border-line">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="font-mono text-ink transition-colors group-hover:text-signal">{social.label}</span>
                  <span className="text-[0.9375rem]">{social.note}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            Or by email, at{" "}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
