import type { Metadata } from "next";
import { GamePanel } from "@/components/game-panel";
import { Icon } from "@/components/icon";
import { Window } from "@/components/window";
import { emptySlots, games } from "@/lib/games";

export const metadata: Metadata = {
  title: "Our Games",
  description: "Games by The Pixeleet Society, free to play.",
};

export default function GamesPage() {
  return (
    <Window icon="joystick" label="C:\Society\Games" status={games.length === 1 ? "1 game" : `${games.length} games`}>
      <h1 className="text-[clamp(1.875rem,5vw,3rem)] leading-tight font-normal tracking-[-0.055em]">Our games</h1>
      <div className="mt-10 space-y-16">
        {games.map((game) => (
          <GamePanel key={game.slug} game={game} />
        ))}
      </div>
      {emptySlots > 0 && (
        <ul className="mt-16 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: emptySlots }, (_, index) => (
            <li key={index} className="flex items-center gap-4 border border-dashed border-line px-5 py-6 font-mono text-[0.9375rem] text-faint">
              <Icon name="disk" className="size-7" />
              Slot {games.length + index + 1}, empty
            </li>
          ))}
        </ul>
      )}
    </Window>
  );
}
