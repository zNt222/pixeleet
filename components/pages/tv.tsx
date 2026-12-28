"use client";

import { Television } from "@/components/television";
import { Window } from "@/components/window";
import { useWords } from "@/lib/i18n";
import { videos } from "@/lib/videos";

export function Tv() {
  const { tv } = useWords();
  return (
    <Window icon="tv" label="C:\Society\TV" status={`${tv.count}: ${videos.length}`}>
      <Television />
    </Window>
  );
}
