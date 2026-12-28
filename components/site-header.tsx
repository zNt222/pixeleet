"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { DoorMark } from "@/components/door-mark";
import { site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const trimmed = pathname.replace(/\/$/, "");

  // Articles belong to Home.
  const isCurrent = (href: string) =>
    trimmed === href.replace(/\/$/, "") || (href === "/home/" && trimmed.startsWith("/blog/"));

  // Close the menu after navigating, and if the window grows past it.
  useEffect(() => menu.current?.close(), [pathname]);
  useEffect(() => {
    const wide = matchMedia("(min-width: 48rem)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const brand = (
    <Link href="/" className="flex items-center gap-3 py-2 font-mono text-[0.9375rem] text-ink">
      <DoorMark className="h-[22px] w-auto" />
      {site.name}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-night">
      <div className="shell flex h-16 items-center justify-between">
        {brand}

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-9 font-mono text-[0.9375rem]">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="group relative flex h-16 items-center text-soft transition-colors duration-150 hover:text-ink aria-[current=page]:text-ink"
                >
                  {item.label}
                  {/* The marker sits on the header's own hairline. */}
                  <span
                    aria-hidden
                    className="absolute -bottom-px left-0 h-[3px] w-0 bg-faint transition-[width] duration-200 ease-out group-hover:w-full group-aria-[current=page]:w-full group-aria-[current=page]:bg-signal"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="-mr-3 min-h-11 px-3 font-mono text-[0.9375rem] text-ink md:hidden"
        >
          Menu
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-night open:flex"
      >
        <div className="border-b border-line">
          <div className="shell flex h-16 items-center justify-between">
            {brand}
            <button
              type="button"
              onClick={() => menu.current?.close()}
              className="-mr-3 min-h-11 px-3 font-mono text-[0.9375rem] text-ink"
            >
              Close
            </button>
          </div>
        </div>
        <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => menu.current?.close()}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="group flex items-center gap-4 py-3 font-pixel text-[2.5rem] leading-tight tracking-[-0.03em] text-soft active:text-signal aria-[current=page]:text-ink"
                >
                  {item.label}
                  <span aria-hidden className="hidden size-2.5 bg-signal group-aria-[current=page]:block" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="shell flex flex-wrap gap-x-7 pb-8 font-mono text-[0.9375rem]">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer" className="block py-2 text-soft">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </header>
  );
}
