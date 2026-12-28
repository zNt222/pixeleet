"use client";

import { Index, Window } from "@/components/window";
import { useLang } from "@/lib/i18n";
import { legal, sections, type Document } from "@/lib/legal";

/** Terms of use and privacy policy, as pages of their own. */
export function Papers({ document }: { document: Document }) {
  const words = legal[useLang()];
  return (
    <Window
      icon="note"
      label={`${document}.txt`}
      status={words.updated}
      picture="paper"
      title={words[document]}
      long
      index={
        <Index
          label={`${words.terms}, ${words.privacy}`}
          items={(["terms", "privacy"] as const).map((item) => ({ key: item, name: words[item], href: `/${item}/`, current: item === document }))}
        />
      }
    >
      <article className="border-black px-4 pt-6 pb-12 max-lg:border-t md:px-12 md:pt-9 md:pb-16">
        <div className="prose">
          {sections(words, document).map((section) => (
            <section key={section.title} className="first:[&_h2]:mt-0!">
              <h2>{section.title}</h2>
              <p className="text-pretty">{section.text}</p>
            </section>
          ))}
        </div>
      </article>
    </Window>
  );
}
