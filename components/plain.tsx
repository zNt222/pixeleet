"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { rich, Steps, systemNames, Address } from "@/components/pages/reader";
import { games } from "@/lib/games";
import { glitch, prepare } from "@/lib/glitch";
import { guides, guideWords, systems } from "@/lib/guides";
import { setLang, useLang, useWords } from "@/lib/i18n";
import { languages, localeOf, pick, type Lang } from "@/lib/lang";
import { legal, sections, type Document } from "@/lib/legal";
import type { Post, PostSummary } from "@/lib/posts";
import { asset, DESK, PLAIN, site, socials } from "@/lib/site";

/*
  The institutional version: the same contents as a plain blog of 2010, black on
  white and nothing else. The look is the .plain part of app/globals.css.
*/

const menu = [
  { key: "home", path: "" },
  { key: "games", path: "games/" },
  { key: "guides", path: "guides/" },
  { key: "about", path: "about/" },
  { key: "contact", path: "contact/" },
] as const;

const longDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(localeOf(lang), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

export function Plain({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = `${usePathname().replace(/\/$/, "")}/`;
  const lang = useLang();
  const { nav, gate, land } = useWords();
  useEffect(prepare, []);

  return (
    <div className="plain plain-page">
      <header>
        <p className="plain-name">
          <Link href={PLAIN}>thepixeleetsociety</Link>
        </p>
        <p>{land.tagline}</p>
        <nav aria-label="Main">
          <ul>
            {menu.map(({ key, path }) => {
              const href = PLAIN + path;
              const here = path ? pathname.startsWith(href) : pathname === href || pathname.startsWith(`${PLAIN}blog/`);
              return (
                <li key={key}>
                  <Link href={href} aria-current={here ? "page" : undefined}>
                    {nav[key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <ul>
          {languages.map((item) => (
            <li key={item.id}>
              <button type="button" lang={item.locale} aria-pressed={item.id === lang} onClick={() => setLang(item.id)}>
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        <ul>
          <li>
            <Link
              href={DESK}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                event.preventDefault();
                glitch(() => router.push(DESK));
              }}
            >
              {gate.pixeleet}
            </Link>
          </li>
          {(["terms", "privacy"] as const).map((item) => (
            <li key={item}>
              <Link href={`${PLAIN}${item}/`}>{legal[lang][item]}</Link>
            </li>
          ))}
        </ul>
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
      </footer>
    </div>
  );
}

export function PlainBlog({ posts }: { posts: PostSummary[] }) {
  const lang = useLang();
  const { gate, home } = useWords();
  return (
    <>
      <h1 className="sr-only">{home.recent}</h1>
      {posts.map((post) => {
        const text = post.text[lang] ?? post.text.en;
        const href = `${PLAIN}blog/${post.slug}/`;
        return (
          <article key={post.slug}>
            <h2>
              <Link href={href}>{text.title}</Link>
            </h2>
            <time dateTime={post.date}>{longDate(post.date, lang)}</time>
            <p>{text.excerpt}</p>
            <p>
              <Link href={href} aria-label={`${gate.more}: ${text.title}`}>
                {gate.more}
              </Link>
            </p>
          </article>
        );
      })}
    </>
  );
}

export function PlainPost({ post, newer, older }: { post: Post; newer?: PostSummary; older?: PostSummary }) {
  const lang = useLang();
  const { post: words } = useWords();
  const text = post.text[lang] ?? post.text.en;
  const near = [newer, older].filter((item) => item !== undefined);
  return (
    <>
      <article>
        <h1>{text.title}</h1>
        <time dateTime={post.date}>{longDate(post.date, lang)}</time>
        {/* Markdown from /content/blog, written by the site's owner. */}
        <div dangerouslySetInnerHTML={{ __html: text.html }} />
      </article>
      <nav aria-label={words.all}>
        <ul className="plain-list">
          {near.map((item) => (
            <li key={item.slug}>
              <Link href={`${PLAIN}blog/${item.slug}/`}>{(item.text[lang] ?? item.text.en).title}</Link>
            </li>
          ))}
          <li>
            <Link href={PLAIN}>{words.all}</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export function PlainGames() {
  const lang = useLang();
  const { games: words, nav } = useWords();
  return (
    <>
      <h1>{nav.games}</h1>
      <p>{words.betaText}</p>
      {games.map((game) => (
        <article key={game.slug}>
          <h2>{game.title}</h2>
          <p>{pick(game.description, lang)}</p>
          {game.more && <p>{pick(game.more, lang)}</p>}
          <p>
            {/* The game alone, on a page of its own. */}
            {game.embed ? <a href={asset(game.embed.src)}>{words.now}</a> : words.soon}
            {game.size && ` (${game.size})`}
            {game.post && (
              <>
                {". "}
                <Link href={`${PLAIN}blog/${game.post}/`}>{words.article}</Link>
              </>
            )}
          </p>
        </article>
      ))}
    </>
  );
}

export function PlainGuides() {
  const words = guideWords[useLang()];
  const { nav } = useWords();
  return (
    <>
      <h1>{nav.guides}</h1>
      <p>{words.intro}</p>
      <ul className="plain-list">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link href={`${PLAIN}guides/${guide.slug}/`}>{guide.system}</Link>, {guide.emulator}
          </li>
        ))}
      </ul>
    </>
  );
}

export function PlainGuide({ slug }: { slug: string }) {
  const words = guideWords[useLang()];
  const guide = guides.find((item) => item.slug === slug)!;
  const text = words.guides[slug];
  return (
    <article>
      <h1>{guide.system}</h1>
      <p>{text.about}</p>
      <p>
        {words.emulator}: {guide.emulator}
        <br />
        {words.bios}: {words.biosIs[guide.bios]}
        <br />
        {words.power}: {words.powerIs[guide.power]}
        <br />
        {words.site}: <Address href={guide.site} />
      </p>
      {systems.map((system) => (
        <section key={system}>
          <h2>
            {words.install}, {systemNames[system]}
          </h2>
          <Steps
            items={guide.install[system].map(({ how, value = "", name }) => (
              <>
                {words.how[how].replace("{name}", name ?? guide.emulator).replace("{value}", value)}{" "}
                {value.startsWith("https:") && <Address href={value} />}
                {/^(winget|brew|flatpak) /.test(value) && <code>{value}</code>}
              </>
            ))}
          />
        </section>
      ))}
      <h2>{words.first}</h2>
      <Steps items={text.first.map((line) => rich(line, guide.link))} />
      <h2>{words.tip}</h2>
      <p>{rich(text.tip, guide.link)}</p>
      <h2>{words.rule}</h2>
      <p>{words.ruleText}</p>
    </article>
  );
}

export function PlainAbout() {
  const { about, nav } = useWords();
  return (
    <article>
      <h1>{nav.about}</h1>
      <p>{about.p1}</p>
      <p>{about.p2}</p>
      <p>{about.p3}</p>
    </article>
  );
}

export function PlainContact() {
  const { contact, nav } = useWords();
  return (
    <article>
      <h1>{nav.contact}</h1>
      <p>{contact.intro}</p>
      {/* Shown as soon as lib/site.ts has a real address. */}
      {!site.email.endsWith("@example.com") && (
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      )}
      <ul className="plain-list">
        {socials.map((social) => (
          <li key={social.key}>
            <a href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function PlainPapers({ document }: { document: Document }) {
  const words = legal[useLang()];
  return (
    <article>
      <h1>{words[document]}</h1>
      <p>{words.updated}</p>
      {sections(words, document).map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </article>
  );
}
