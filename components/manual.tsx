import type { ReactNode } from "react";
import type { Guide } from "@/lib/guides";

/** One flat drawing per manual, on a 200 by 150 field. White, black and the accent of the book. */
const drawings: Record<string, (accent: string) => ReactNode> = {
  retroarch: (accent) => (
    <>
      <path d="M34 22h132v88h-16v20H50v-20H34z" fill={accent} />
      <path d="M52 36h96v52H52z" fill="#fff" />
      <path d="M62 130v-14M76 130v-14M90 130v-14M104 130v-14M118 130v-14M132 130v-14" />
      <path d="M64 58h10V48h10v10h10v10H84v10H74V68H64z" fill="#000" stroke="none" />
      <circle cx="116" cy="66" r="7" fill={accent} />
      <circle cx="134" cy="58" r="7" fill={accent} />
      <path d="M42 98h26M132 98h26" />
    </>
  ),
  "game-boy-advance": (accent) => (
    <>
      <path d="M24 46q10-18 34-18h84q24 0 34 18l8 44q-4 32-32 32H48q-28 0-32-32z" fill="#fff" />
      <path d="M62 42h76v58H62z" fill="#000" />
      <path d="M70 50h60v42H70z" fill={accent} />
      <path d="m70 92 18-22 14 14 10-10 18 18z" fill="#000" stroke="none" />
      <path d="M34 62h7v-7h7v7h7v7h-7v7h-7v-7h-7z" fill="#000" stroke="none" />
      <circle cx="152" cy="70" r="6" fill={accent} />
      <circle cx="167" cy="61" r="6" fill={accent} />
      <path d="M84 110h32" />
    </>
  ),
  "nintendo-64": (accent) => (
    <>
      <path d="M28 40q0-18 22-18h100q22 0 22 18l-6 66q-4 16-14 16t-14-16l-4-28h-14v44q-4 20-14 20t-14-20V78H72l-4 28q-4 16-14 16t-14-16z" fill="#fff" transform="translate(-3 0)" />
      <circle cx="97" cy="80" r="11" fill="#000" />
      <circle cx="97" cy="77" r="6" fill={accent} />
      <path d="M42 46h8v-8h8v8h8v8h-8v8h-8v-8h-8z" fill="#000" stroke="none" />
      <circle cx="146" cy="38" r="5" fill={accent} />
      <circle cx="146" cy="60" r="5" fill={accent} />
      <circle cx="135" cy="49" r="5" fill={accent} />
      <circle cx="157" cy="49" r="5" fill={accent} />
      <circle cx="97" cy="42" r="5" fill="#e8313a" />
    </>
  ),
  playstation: (accent) => (
    <>
      <circle cx="100" cy="75" r="62" fill="#111" />
      <path d="M100 75 143 30a62 62 0 0 1 18 32zM100 75 57 120a62 62 0 0 1-18-32z" fill={accent} stroke="none" />
      <circle cx="100" cy="75" r="62" />
      <circle cx="100" cy="75" r="42" stroke="#fff" strokeWidth="1" />
      <circle cx="100" cy="75" r="22" fill="#fff" />
      <circle cx="100" cy="75" r="8" fill="#111" />
    </>
  ),
  dreamcast: (accent) => (
    <>
      <path d="M20 62q4-34 40-36h80q36 2 40 36l-8 44q-14 22-40 8l-8-6H76l-8 6q-26 14-40-8z" fill="#fff" />
      <path d="M72 16h56v54H72z" fill="#e4e4e4" />
      <path d="M80 24h40v28H80z" fill={accent} />
      <path d="M88 44h6v-6h6v-6h6v6h6v6" />
      <circle cx="44" cy="58" r="13" fill="#000" />
      <circle cx="44" cy="56" r="7" fill={accent} />
      <path d="M40 84h7v-7h7v7h7v7h-7v7h-7v-7h-7z" fill="#000" stroke="none" />
      <circle cx="152" cy="56" r="6" fill="#e8313a" />
      <circle cx="165" cy="69" r="6" fill="#2f8df0" />
      <circle cx="139" cy="69" r="6" fill="#ffe01b" />
      <circle cx="152" cy="82" r="6" fill="#1fa05a" />
    </>
  ),
  "playstation-2": (accent) => (
    <>
      {[
        [14, 60],
        [36, 98],
        [58, 34],
        [80, 82],
        [102, 118],
        [124, 50],
        [146, 92],
        [168, 26],
      ].map(([x, h]) => (
        <g key={x}>
          <path d={`M${x} ${140 - h}h18v${h}h-18z`} fill={accent} />
          <path d={`M${x} ${140 - h}l6-8h18l-6 8z`} fill="#fff" />
          <path d={`M${x + 18} ${140 - h}l6-8v${h}l-6 8z`} fill="#000" />
        </g>
      ))}
    </>
  ),
  "gamecube-wii": (accent) => (
    <>
      <path d="M100 14 156 44v62l-56 32-56-32V44z" fill={accent} />
      <path d="M100 76 156 44v62l-56 32z" fill="#000" />
      <path d="M100 14 156 44l-56 32-56-32z" fill="#fff" />
      <ellipse cx="100" cy="44" rx="30" ry="16" fill={accent} />
      <ellipse cx="100" cy="44" rx="8" ry="4" fill="#fff" />
      <path d="M54 76l34 19v14L54 90z" fill="#fff" />
    </>
  ),
  "nintendo-ds": (accent) => (
    <>
      <path d="M44 8h112v64H44z" fill="#fff" />
      <path d="M44 78h112v64H44z" fill="#fff" />
      <path d="M52 71h20v8H52zM128 71h20v8h-20z" fill="#000" />
      <path d="M68 16h64v46H68zM68 88h64v46H68z" fill="#000" />
      <path d="M68 16h64v46H68z" fill={accent} />
      <path d="M76 124q10-34 24-18t24-10" stroke={accent} strokeWidth="4" />
      <path d="m124 96 34-34 7 7-34 34-10 3z" fill="#ffe01b" />
      <path d="M50 106h5v-5h5v5h5v5h-5v5h-5v-5h-5z" fill="#000" stroke="none" />
    </>
  ),
  psp: (accent) => (
    <>
      <path d="M36 38h128q26 6 26 37t-26 37H36q-26-6-26-37t26-37z" fill="#000" />
      <path d="M48 46h104v58H48z" fill={accent} />
      <path d="M48 84q26-26 52-6t52-14v40H48z" fill="#fff" />
      <path d="M24 62h7v-7h7v7h6v7h-6v7h-7v-7h-7z" fill="#fff" stroke="none" />
      <circle cx="33" cy="91" r="6" fill="#fff" />
      <g stroke="#fff">
        <circle cx="168" cy="58" r="4" />
        <circle cx="178" cy="68" r="4" />
        <circle cx="168" cy="78" r="4" />
        <circle cx="159" cy="68" r="4" />
      </g>
    </>
  ),
  "playstation-3": (accent) => (
    <>
      <path d="M28 132V44Q28 18 60 18h84q28 4 28 32v82z" fill={accent} />
      <path d="M44 132V56q0-22 26-22h78q12 4 12 20v78z" fill="#000" />
      <path d="M58 60h86" stroke="#fff" />
      <path d="M58 72h52" stroke={accent} />
      <circle cx="140" cy="72" r="3" fill="#7cff6b" stroke="none" />
      <path d="M20 132h160v8H20z" fill="#fff" />
    </>
  ),
  "ms-dos": (accent) => (
    <>
      <path d="M44 12h100l14 14v112H44z" fill="#000" />
      <path d="M66 12h64v44H66z" fill="#c0c0c0" />
      <path d="M108 18h14v32h-14z" fill="#000" />
      <path d="M56 74h90v64H56z" fill="#fff" />
      <path d="M56 74h90v12H56z" fill={accent} />
      <path d="m66 98 12 9-12 9M86 118h24" strokeWidth="4" />
    </>
  ),
  "point-and-click": (accent) => (
    <>
      <path d="M14 104h54v14H14zM74 104h54v14H74zM134 104h52v14h-52zM14 124h54v14H14zM74 124h54v14H74zM134 124h52v14h-52z" fill={accent} />
      <path d="M14 14h172v82H14z" fill="#1b2050" />
      <circle cx="150" cy="38" r="13" fill="#fff" />
      <path d="M14 96V80q30-22 62-6t58-8 52 4v26z" fill="#000" />
      <path d="M76 34v66l16-15 11 25 12-5-11-25h22z" fill="#fff" />
    </>
  ),
};

export const Drawing = ({ guide, className = "" }: { guide: Guide; className?: string }) => (
  <svg viewBox="0 0 200 150" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" aria-hidden className={className}>
    {drawings[guide.slug]?.(guide.book.accent)}
  </svg>
);

/** The front cover of a manual, as it stands in the library. */
export function Manual({ guide }: { guide: Guide }) {
  const { background, color } = guide.book;
  return (
    <span className="manual relative block aspect-[3/4] w-full overflow-hidden" style={{ background, color }}>
      <span className="absolute inset-0 flex flex-col pt-[6cqw] pr-[6cqw] pb-[5cqw] pl-[11cqw]">
        <span className={`display [--lead:0.86] [--shrink:1] ${/^PlayStation \d$/.test(guide.system) ? "[--size:18cqw]" : "[--size:21cqw]"}`}>{guide.system}</span>
        <Drawing guide={guide} className="my-auto w-full" />
        <span className="text-[max(0.875rem,8cqw)] leading-none font-bold">{guide.emulator}</span>
      </span>
    </span>
  );
}
