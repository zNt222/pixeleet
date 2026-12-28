import type { ReactNode } from "react";
import { site } from "@/lib/site";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="px-2 pt-2 sm:px-6 sm:pt-6 lg:pt-10">{children}</main>
      <footer className="mx-auto flex max-w-[1080px] flex-wrap justify-between gap-x-8 gap-y-1 px-4 py-8 font-mono text-[0.875rem] text-faint sm:px-6">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex gap-6">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer" className="hover:bg-title hover:text-white">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
