import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon";

type Props = ComponentProps<"div"> & { icon: IconName; label: ReactNode; labelId?: string };

/** The bar on top of every window. Children are its buttons. */
export function TitleBar({ icon, label, labelId, children, className = "", ...rest }: Props) {
  return (
    <div
      {...rest}
      className={`flex min-h-11 items-center gap-2.5 bg-title pl-3 font-mono text-[0.9375rem] text-white ${className}`}
    >
      <Icon name={icon} className="size-[18px]" />
      <span id={labelId} className="min-w-0 flex-1 truncate">
        {label}
      </span>
      <div className="flex self-stretch">{children}</div>
    </div>
  );
}

export const controlClass =
  "grid w-11 place-items-center border-l border-white/20 text-white hover:bg-white hover:text-title focus-visible:-outline-offset-4";

const glyphs = {
  minimize: "M3 10.500h8",
  maximize: "M2.500 2.500h9v9h-9zM2.500 4.500h9",
  restore: "M4.500 4.500v-2h7v7h-2M2.500 4.500h7v7h-7z",
  close: "M3 3l8 8M11 3l-8 8",
} as const;

export const Glyph = ({ name }: { name: keyof typeof glyphs }) => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" aria-hidden className="size-3.5">
    <path d={glyphs[name]} />
  </svg>
);
