import type { ReactNode } from "react";

/** The icons on the desktop, in colour, on a 32px grid with a black outline. */
const icons = {
  folder: (
    <>
      <path d="M2.500 7.500h10l3 3h13v16h-26z" fill="#e0a92e" />
      <path d="M5.500 12.500h25l-3 14h-25z" fill="#ffd968" />
      <path d="M6.500 13.500h22.500" stroke="#fff3c4" />
    </>
  ),
  joystick: (
    <>
      <path d="M14.500 10.500h3v11h-3z" fill="#4a4a4a" />
      <circle cx="16" cy="7" r="4.500" fill="#e8313a" />
      <path d="M13.500 6a2.500 2.500 0 0 1 2-2" stroke="#ffb3b0" />
      <path d="M3.500 20.500h25v8h-25z" fill="#5b6ee0" />
      <path d="M4.500 21.500h23" stroke="#a9b5ff" />
      <ellipse cx="16" cy="20.500" rx="5" ry="2" fill="#23232b" />
      <circle cx="23.500" cy="25" r="2" fill="#ffe45c" />
      <circle cx="8.500" cy="25" r="2" fill="#7cff6b" />
    </>
  ),
  book: (
    <>
      <path d="M4.500 5.500h6v22h-6z" fill="#c22f3a" />
      <path d="M10.500 3.500h7v24h-7z" fill="#2f63c8" />
      <path d="m18 8.500 6-1.500 5 19.500-6 1.500z" fill="#1f9a6b" />
      <path d="M5 9.500h5M5 11.500h5M12 8.500h4M12 22.500h4" stroke="#ffe45c" />
      <path d="m19.500 12 4.500-1.200M22.500 24l4.500-1.200" stroke="#fff" />
      <path d="M1.500 27.500h29v2h-29z" fill="#9a6a3a" />
    </>
  ),
  tv: (
    <>
      <path d="m10 2.500 6 6.500 6-6.500" />
      <path d="M2.500 9.500h27v18h-27z" fill="#a9683a" />
      <path d="M5.500 12.500h16v12h-16z" fill="#46b7e8" />
      <path d="m10.500 14.500 7 4-7 4z" fill="#fff" />
      <circle cx="25.500" cy="14.500" r="1.500" fill="#ffe45c" />
      <circle cx="25.500" cy="19" r="1.500" fill="#ffe45c" />
      <path d="M24 23.500h3M6.500 28v2M25.500 28v2" />
    </>
  ),
  computer: (
    <>
      <path d="M4.500 3.500h23v17h-23z" fill="#e4dcc3" />
      <path d="M7.500 6.500h17v11h-17z" fill="#008a8a" />
      <path d="M9.500 9.500h6M9.500 12.500h9" stroke="#9dffe9" />
      <path d="M12.500 20.500h7v3h-7z" fill="#b9b198" />
      <path d="M2.500 23.500h27v5h-27z" fill="#e4dcc3" />
      <path d="M5 26h13" stroke="#77705c" />
      <path d="M22.500 26h4" stroke="#1f9a3b" />
    </>
  ),
  letter: (
    <>
      <path d="M2.500 7.500h27v18h-27z" fill="#fffdf2" />
      <path d="m2.500 25.500 10-9.500M29.500 25.500l-10-9.500" stroke="#a49d84" />
      <path d="m2.500 7.500 13.500 11 13.500-11z" fill="#f3e6b8" />
      <circle cx="16" cy="18" r="3.500" fill="#e8313a" />
    </>
  ),
  paper: (
    <>
      <path d="M6.500 2.500h13l6 6v21h-19z" fill="#fffdf2" />
      <path d="M19.500 2.500v6h6z" fill="#b9b198" />
      <path d="M10 13h12M10 16.500h12M10 20h12M10 23.500h7" stroke="#2f63c8" />
      <circle cx="21.500" cy="25" r="3" fill="#e8313a" />
    </>
  ),
  words: (
    <>
      <circle cx="13" cy="15" r="11.500" fill="#3f8df0" />
      <path d="M5 8.500c4-1 7 1 6 4s-5 2-5 5 3 3 3 6c-4-1.500-7-5-7-9 0-2.500 1-4.500 3-6zM15 4c3 1 6 3 7.500 6-2 2-6 2-7 0s-2-4-.5-6z" fill="#4fce6b" stroke="none" />
      <circle cx="13" cy="15" r="11.500" />
      <path d="M13.500 16.500h16v10h-7l-4 4v-4h-5z" fill="#fff" />
      <path d="M16.500 20.500h10M16.500 23.500h6" stroke="#e8313a" />
    </>
  ),
  hazard: (
    <>
      <path d="M16 3.500 30 28.500H2z" fill="#ffd21f" strokeLinejoin="round" />
      <path d="M14.500 11.500h3l-.7 9h-1.600zM14.500 23h3v2.500h-3z" fill="#000" stroke="none" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ColorIconName = keyof typeof icons;

export const ColorIcon = ({ name, className = "size-10 [@media(max-height:660px)]:size-8" }: { name: ColorIconName; className?: string }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="#000" aria-hidden className={`shrink-0 ${className}`}>
    {icons[name]}
  </svg>
);
