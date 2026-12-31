"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { rich, Steps, systemNames, Address } from "@/components/pages/reader";
import { Leaderboard } from "@/components/leaderboard";
import { Player } from "@/components/player";
import { games, type Game } from "@/lib/games";
import { glitch, prepare } from "@/lib/glitch";
import { guides, guideWords, systems } from "@/lib/guides";
import { setLang, useLang, useWords } from "@/lib/i18n";
import { languages, localeOf, pick, type Lang } from "@/lib/lang";
import { legal, sections, type Document } from "@/lib/legal";
import type { Post, PostSummary } from "@/lib/posts";
import { asset, DESK, PLAIN, site, socials } from "@/lib/site";

/*
  The institutional version: the same contents as a plain blog of 2010, black on
  white, with a black bar, a highlighter and the colours of the games. The look is the .plain part of app/globals.css.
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

/** What a post is about, as a word gone over with a highlighter. It leads to its part of the site. */
function Badge({ topic }: { topic: string }) {
  const { nav, gate } = useWords();
  // The English topic of the article decides, whatever language is on.
  const [name, path, kind] =
    topic === "Our games" ? [nav.games, "games/", "games"] : topic === "How-to" ? [nav.guides, "guides/", "guides"] : [gate.blog, "", "blog"];
  return (
    <Link href={PLAIN + path} className="plain-badge" data-kind={kind}>
      {name}
    </Link>
  );
}

const NAME = "thepixeleetsociety";

/** The name, typed at a prompt: it writes itself, waits, goes back and starts again. */
function Prompt() {
  const [length, setLength] = useState(NAME.length);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    let at = 0;
    let step = 1;
    const tick = () => {
      setLength(at);
      let wait = step > 0 ? 70 + Math.random() * 70 : 32;
      if (at === NAME.length && step > 0) [step, wait] = [-1, 9000];
      else if (at === 0 && step < 0) [step, wait] = [1, 700];
      at += step;
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 350);
    return () => clearTimeout(timer);
  }, []);
  return (
    <p className="plain-name">
      <Link href={PLAIN} aria-label={NAME}>
        <span aria-hidden>
          &gt;{NAME.slice(0, length)}
          <i />
        </span>
      </Link>
    </p>
  );
}

/** The black bar. A pink line slides under the section you point at, and rests under the one you are in. */
function Bar({ pathname }: { pathname: string }) {
  const { nav, gate } = useWords();
  const lang = useLang();
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [line, setLine] = useState<{ left: number; width: number } | null>(null);
  const isHere = (path: string) => (path ? pathname.startsWith(PLAIN + path) : pathname === PLAIN || pathname.startsWith(`${PLAIN}blog/`));
  const current = menu.find(({ path }) => isHere(path));

  const under = useCallback((link?: HTMLElement | null) => {
    const target = link ?? list.current?.querySelector<HTMLElement>("[aria-current]");
    setLine(target ? { left: target.offsetLeft, width: target.offsetWidth } : null);
  }, []);
  useEffect(() => {
    const measure = () => under();
    const frame = requestAnimationFrame(measure);
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", measure);
    };
  }, [under, pathname, lang]);

  return (
    <header className="plain-bar" data-open={open || undefined} onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <div>
        <button type="button" className="plain-menu" aria-expanded={open} aria-controls="plain-nav" onClick={() => setOpen(!open)}>
          <span>{current ? nav[current.key] : gate.menu}</span>
          <span className="sr-only">{gate.menu}</span>
          <i aria-hidden />
        </button>
        <nav id="plain-nav" aria-label={gate.menu}>
          <ul ref={list} onPointerLeave={() => under()} onBlur={() => under()}>
            {menu.map(({ key, path }) => (
              <li key={key}>
                <Link
                  href={PLAIN + path}
                  aria-current={isHere(path) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  onPointerEnter={(event) => under(event.currentTarget)}
                  onFocus={(event) => under(event.currentTarget)}
                >
                  {nav[key]}
                </Link>
              </li>
            ))}
            {line && <li aria-hidden className="plain-line" style={{ width: line.width, translate: `${line.left}px 0` }} />}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Plain({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = `${usePathname().replace(/\/$/, "")}/`;
  const lang = useLang();
  const { gate, land } = useWords();
  useEffect(prepare, []);

  return (
    <div className="plain">
      <Bar pathname={pathname} />
      <div className="plain-page">
      <header>
        <Prompt />
        <p>{land.tagline}</p>
      </header>
      {/* The key makes each page fade in. */}
      <main key={pathname}>{children}</main>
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
            <Badge topic={post.text.en.topic} />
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
        <Badge topic={post.text.en.topic} />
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
  const { games: words, nav, app } = useWords();
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<Game | null>(null);
  /** True while the browser's Back button is set to close the game. */
  const guarded = useRef(false);

  useEffect(() => {
    const back = () => {
      guarded.current = false;
      dialog.current?.close();
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);

  const play = (game: Game) => {
    setPlaying(game);
    dialog.current?.showModal();
    history.pushState(null, "", location.pathname);
    guarded.current = true;
  };
  const closed = () => {
    setPlaying(null); // emptying the window is what stops the game and its sound
    if (guarded.current) {
      guarded.current = false;
      history.back();
    }
  };

  return (
    <>
      <h1>{nav.games}</h1>
      <p>{words.betaText}</p>
      {games.map((game) => (
        <article key={game.slug} className="plain-game" style={{ "--tint": game.cabinet?.trim, "--deep": game.cabinet?.body } as CSSProperties}>
          <button type="button" className="plain-cover" disabled={!game.embed} aria-label={`${words.now}: ${game.title}`} onClick={() => play(game)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(game.cover.src)} alt="" loading="lazy" />
          </button>
          <div>
            <h2>{game.title}</h2>
            <p className="plain-facts">
              {game.genre && <span>{pick(game.genre, lang)}</span>}
              {game.size && <span>{game.size}</span>}
            </p>
            <p>{pick(game.description, lang)}</p>
          </div>
          {game.more && <p>{pick(game.more, lang)}</p>}
          <Leaderboard slug={game.slug} plain />
          <p className="plain-actions">
            {game.embed ? (
              <>
                <button type="button" className="plain-button" onClick={() => play(game)}>
                  {words.now}
                </button>
                {/* A real page load: phones only offer to install what a page declares when it opens. */}
                <a className="plain-button" data-quiet href={asset(`/install/${game.slug}/`)}>
                  {app.add}
                </a>
              </>
            ) : (
              words.soon
            )}
            {game.post && <Link href={`${PLAIN}blog/${game.post}/`}>{words.article}</Link>}
          </p>
        </article>
      ))}
      <dialog ref={dialog} aria-labelledby="view-title" onClose={closed} className="plain-player" data-full={playing?.embed?.full || undefined}>
        {playing?.embed && <Player key={playing.slug} game={playing} embed={playing.embed} onClose={() => dialog.current?.close()} plain />}
      </dialog>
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
