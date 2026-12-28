"use client";

import { Icon } from "@/components/icon";
import { useWords } from "@/lib/i18n";
import { site } from "@/lib/site";

/** The two buttons that ask for a follow. */
export function Follow({ className = "" }: { className?: string }) {
  const { ui } = useWords();
  const button = "button gap-2.5 px-3.5 leading-tight";
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a href={site.instagram} target="_blank" rel="noreferrer" className={`${button} bg-hot hover:bg-white`}>
        <Icon name="camera" className="size-5" />
        {ui.instagram}
      </a>
      <a href={`${site.youtube}?sub_confirmation=1`} target="_blank" rel="noreferrer" className={`${button} bg-acid hover:bg-white`}>
        <Icon name="video" className="size-5" />
        {ui.youtube}
      </a>
    </div>
  );
}
