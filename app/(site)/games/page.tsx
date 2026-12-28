import type { Metadata } from "next";
import { GameLibrary } from "@/components/game-library";
import { PageTitle } from "@/components/page-title";
import { games } from "@/lib/games";

export const metadata: Metadata = {
  title: "Our Games",
  description: "Small, polished games you can play in the browser.",
};

export default function GamesPage() {
  return (
    <div className="shell">
      <PageTitle title="Our games">
        Each one fits in an evening, and most fit in a coffee break. They run in the browser, with nothing to install.
      </PageTitle>
      <GameLibrary games={games} />
    </div>
  );
}
