import type { ReactNode } from "react";
import { site } from "@/lib/site";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main data-sky className="px-2 pt-2 sm:px-6 sm:pt-6 lg:pt-10">{children}</main>
      <footer data-sky className="px-2 pt-3 pb-6 sm:px-6">
        <div className="raised mx-auto flex max-w-[1080px] flex-wrap justify-between gap-x-8 gap-y-1 bg-chrome px-3 py-1.5 font-mono text-[0.875rem] text-black">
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
        </div>
      </footer>
    </>
  );
}
