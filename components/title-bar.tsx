"use client";

import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "@/components/icon";
import { dragWindow } from "@/lib/drag";

type Props = ComponentProps<"div"> & { icon: IconName; label: ReactNode; labelId?: string };

/** The bar on top of every window. Children are its buttons. */
export function TitleBar({ icon, label, labelId, children, className = "", ...rest }: Props) {
  return (
    <div
      onPointerDown={dragWindow}
      {...rest}
      className={`flex min-h-9 shrink-0 touch-none items-center gap-2.5 bg-linear-to-r from-title to-[#1084d0] pl-2.5 text-[1.0625rem] font-bold text-white select-none ${className}`}
    >
      <Icon name={icon} className="size-[18px]" />
      <span id={labelId} className="min-w-0 flex-1 truncate">
        {label}
      </span>
      <div className="flex gap-[3px] p-[3px]">{children}</div>
    </div>
  );
}

/** Small silver buttons, with a touch area larger than they look. */
export const controlClass =
  "raised relative grid h-[30px] w-8 place-items-center bg-chrome text-black after:absolute after:-inset-y-2 after:inset-x-0 hover:bg-[#dcdcdc] active:pressed focus-visible:-outline-offset-4 focus-visible:outline-black";

const glyphs = {
  minimize: "M3 10.500h8",
  maximize: "M2.500 2.500h9v9h-9zM2.500 4.500h9",
  restore: "M4.500 4.500v-2h7v7h-2M2.500 4.500h7v7h-7z",
  close: "M3 3l8 8M11 3l-8 8",
  expand: "M2.500 5v-2.500H5M9 2.500h2.500V5M11.500 9v2.500H9M5 11.500H2.500V9",
} as const;

export const Glyph = ({ name }: { name: keyof typeof glyphs }) => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" aria-hidden className="size-3.5">
    <path d={glyphs[name]} />
  </svg>
);
