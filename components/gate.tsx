"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { glitch, prepare } from "@/lib/glitch";
import { keepLang, useGuess, wordsIn } from "@/lib/i18n";
import { localeOf } from "@/lib/lang";
import { DESK, PLAIN } from "@/lib/site";

export function Gate() {
  const router = useRouter();
  const lang = useGuess();
  const { gate } = wordsIn(lang);

  useEffect(prepare, []);
  useEffect(() => {
    document.documentElement.lang = localeOf(lang);
  }, [lang]);

  const button = "button min-w-60 px-6";
  return (
    <main className="plain grid min-h-svh place-content-center justify-items-center px-5 py-10 text-center">
      <h1 data-title className="text-[clamp(1.875rem,9.2vw,5rem)] leading-none font-extrabold tracking-[-0.03em]">
        thepixeleetsociety
      </h1>
      <p className="mt-4 text-[1.0625rem] leading-snug text-balance">{gate.choose}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 max-sm:flex-col">
        <Link href={PLAIN} onClick={() => keepLang(lang)} className={button}>
          {gate.institutional}
        </Link>
        <Link
          href={DESK}
          className={button}
          onClick={(event) => {
            keepLang(lang);
            if (event.ctrlKey || event.metaKey || event.shiftKey) return; // a new tab: no show
            event.preventDefault();
            glitch(() => router.push(DESK));
          }}
        >
          {gate.pixeleet}
        </Link>
      </div>
    </main>
  );
}
