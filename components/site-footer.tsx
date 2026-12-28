import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-line lg:mt-40">
      <div className="shell flex flex-col gap-10 py-12 font-mono text-[0.9375rem] md:flex-row md:justify-between">
        <p className="text-faint">
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex gap-16 sm:gap-24">
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-1.5 text-soft transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block py-1.5 text-soft transition-colors hover:text-ink"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
