import type { ReactNode } from "react";
import type { Lang } from "@/lib/lang";

const star = "M0-1 .225-.309H.951L.363.118.588.809 0 .382-.588.809-.363.118-.951-.309H-.225z";
const flags: Record<Lang, ReactNode> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="M0 0l60 40M60 0L0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
    </>
  ),
  it: (
    <>
      <path fill="#009246" d="M0 0h20v40H0z" />
      <path fill="#fff" d="M20 0h20v40H20z" />
      <path fill="#ce2b37" d="M40 0h20v40H40z" />
    </>
  ),
  es: (
    <>
      <path fill="#aa151b" d="M0 0h60v40H0z" />
      <path fill="#f1bf00" d="M0 10h60v20H0z" />
    </>
  ),
  zh: (
    <>
      <path fill="#ee1c25" d="M0 0h60v40H0z" />
      <g fill="#ff0">
        <path d={star} transform="translate(11 11) scale(6)" />
        <path d={star} transform="translate(21 4.500) rotate(20) scale(2)" />
        <path d={star} transform="translate(25 9) rotate(45) scale(2)" />
        <path d={star} transform="translate(25 15) scale(2)" />
        <path d={star} transform="translate(21 19.500) rotate(20) scale(2)" />
      </g>
    </>
  ),
  ja: (
    <>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <circle cx="30" cy="20" r="12" fill="#bc002d" />
    </>
  ),
  ru: (
    <>
      <path fill="#fff" d="M0 0h60v14H0z" />
      <path fill="#0039a6" d="M0 13.300h60v13.400H0z" />
      <path fill="#d52b1e" d="M0 26.700h60V40H0z" />
    </>
  ),
};

export const Flag = ({ lang, className = "h-4 w-6" }: { lang: Lang; className?: string }) => (
  <svg viewBox="0 0 60 40" aria-hidden className={`shrink-0 outline outline-1 outline-black ${className}`}>
    {flags[lang]}
  </svg>
);
