"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ColorIcon, type ColorIconName } from "@/components/color-icon";
import type { IconName } from "@/components/icon";
import { controlClass, Glyph, TitleBar } from "@/components/title-bar";
import { useWords } from "@/lib/i18n";
import { DESK } from "@/lib/site";

type Props = {
  icon: IconName;
  /** The name on the title bar. */
  label: string;
  status?: ReactNode;
  /** The yellow panel: a picture, a headline and a few words. */
  picture: ColorIconName;
  /** Takes the place of the picture and dresses up the headline. */
  attract?: ReactNode;
  title: string;
  /** Long headlines are set smaller. */
  long?: boolean;
  intro?: ReactNode;
  /** On a phone the yellow panel becomes one line, to leave room for what follows. */
  slim?: boolean;
  /** Under the headline: the index of the section. On a phone it goes after the content. */
  index?: ReactNode;
  /** False where a phone already shows the same things in the content. */
  indexOnPhone?: boolean;
  /** Fixed on top of the content. */
  bar?: ReactNode;
  dark?: boolean;
  children: ReactNode;
};

/**
 * The window every page lives in, laid out like a folder in Windows 98: a panel
 * on the left that says where you are, the content on the right. On narrow screens
 * the two become one column.
 * Only the window itself takes clicks: the desktop around it stays usable.
 */
export function Window({ icon, label, status, picture, attract, title, long, intro, slim, index, indexOnPhone = true, bar, dark, children }: Props) {
  const { ui } = useWords();
  const [wide, setWide] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  // So that arrows, Space and Page Down scroll the page straight away.
  useEffect(() => {
    const target = matchMedia("(min-width: 64rem)").matches ? content : page;
    target.current?.focus({ preventScroll: true });
  }, []);

  const resize = () => {
    if (frame.current) frame.current.style.translate = "";
    setWide(!wide);
  };

  return (
    <main
      className={`pointer-events-none fixed inset-x-0 top-0 bottom-(--bar) grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center ${wide ? "p-0" : "p-1.5 sm:p-4 md:pl-34"}`}
    >
      <div
        ref={frame}
        data-window
        className={`window pointer-events-auto raised flex h-full min-h-0 w-full flex-col bg-chrome p-[3px] ${wide ? "" : "max-h-[58rem] max-w-[72rem]"}`}
      >
        <TitleBar icon={icon} label={label} onDoubleClick={resize} data-noprint>
          <Link href={DESK} aria-label={ui.minimize} className={controlClass}>
            <Glyph name="minimize" />
          </Link>
          <button type="button" aria-label={wide ? ui.restore : ui.maximize} onClick={resize} className={`${controlClass} max-md:hidden`}>
            <Glyph name={wide ? "restore" : "maximize"} />
          </button>
          <Link href={DESK} aria-label={ui.close} className={controlClass}>
            <Glyph name="close" />
          </Link>
        </TitleBar>

        <div
          ref={page}
          data-page
          tabIndex={-1}
          className={`pressed scroll-pane mt-[3px] min-h-0 flex-auto text-black outline-none lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:overflow-hidden ${dark ? "bg-pane" : "bg-white"}`}
        >
          <div className={`bg-acid px-4 ${slim ? "max-lg:flex max-lg:items-center max-lg:gap-3 max-lg:border-b max-lg:border-black max-lg:py-2 lg:pt-5 [@media(max-height:30rem)]:max-lg:sr-only" : "pt-5 pb-6"} lg:col-start-1 lg:row-start-1 lg:border-r lg:border-black lg:px-5 lg:pb-5`}>
            {attract ?? <ColorIcon name={picture} className={`${slim ? "size-9" : "size-14"} lg:size-16 [@media(max-height:660px)]:size-10`} />}
            <h1 className={`display ${attract ? "attract" : "hyphens-auto"} ${slim ? "lg:mt-3 [--size:2.25rem] lg:[--size:3.75rem]" : long ? "mt-3 [--size:clamp(2.75rem,11vw,3.25rem)] lg:[--size:2.75rem]" : "mt-3 [--size:clamp(3.5rem,16vw,4.5rem)] lg:[--size:3.75rem]"}`}>
              {title}
            </h1>
            {intro && <div className={`mt-3 max-w-[30rem] text-[1.125rem] leading-snug text-pretty ${slim ? "max-lg:hidden" : ""}`}>{intro}</div>}
          </div>

          <div
            ref={content}
            tabIndex={-1}
            className="scroll-pane outline-none max-lg:overflow-visible lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:min-h-0 lg:flex-col"
          >
            {bar}
            {children}
          </div>

          <div
            data-noprint
            className={`scroll-pane bg-acid outline-none max-lg:overflow-visible max-lg:pt-6 lg:col-start-1 lg:row-start-2 lg:min-h-0 lg:border-r lg:border-black ${indexOnPhone && index ? "" : "max-lg:hidden"}`}
          >
            {index}
          </div>
        </div>
        {status && (
          <div data-noprint className="pressed mt-[3px] shrink-0 truncate px-2.5 py-0.5 text-[1rem] text-black">
            {status}
          </div>
        )}
      </div>
    </main>
  );
}

export type IndexItem = { key: string; name: string; note?: string; href?: string; onClick?: () => void; current?: boolean };

/** The list in the yellow panel. It is the same on every page. */
export function Index({ items, label }: { items: IndexItem[]; label: string }) {
  const row = "flex min-h-10 w-full items-center gap-3 px-4 py-1.5 text-left leading-tight lg:px-5";
  const live = `${row} hover:bg-black hover:text-white focus-visible:-outline-offset-2 focus-visible:outline-black aria-[current]:bg-black aria-[current]:font-bold aria-[current]:text-white`;
  return (
    <nav aria-label={label} className="border-b border-black">
      <ul>
        {items.map(({ key, name, note, href, onClick, current }) => {
          const inside = (
            <>
              <span className="min-w-0 flex-1 font-semibold">{name}</span>
              {note && <span className="shrink-0 text-[1rem]">{note}</span>}
            </>
          );
          return (
            <li key={key} className="border-t border-black">
              {href ? (
                <Link href={href} aria-current={current ? "page" : undefined} className={live}>
                  {inside}
                </Link>
              ) : onClick ? (
                <button type="button" onClick={onClick} aria-current={current || undefined} className={live}>
                  {inside}
                </button>
              ) : (
                <p className={row}>{inside}</p>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
