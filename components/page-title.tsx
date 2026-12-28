import type { ReactNode } from "react";

export function PageTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-6 pt-16 pb-14 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-28 lg:pb-20">
      <h1 className="display lg:col-span-7">{title}</h1>
      <p className="max-w-[34rem] text-[1.125rem] leading-relaxed text-pretty lg:col-span-5">{children}</p>
    </div>
  );
}
