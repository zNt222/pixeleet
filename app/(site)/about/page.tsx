import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are, how we work, and what we hold to.",
};

const manifesto = [
  {
    line: "Small is a decision.",
    note: "A short game can be complete in a way a long one rarely is. We choose a size first, then look for the idea that fills it exactly.",
  },
  {
    line: "Every pixel is placed.",
    note: "Low resolution is not a filter we apply at the end. It is a set of limits we agree to at the start, and it makes each mark count.",
  },
  {
    line: "Remember without repeating.",
    note: "We love old machines for how much they suggested with so little. That is the part worth keeping. The rest can stay in the museum.",
  },
  {
    line: "Respect the player's evening.",
    note: "No streaks, no timers, no reasons to come back other than wanting to. When the game is over, it says so.",
  },
  {
    line: "Finish, then leave the light on.",
    note: "We release things when they are done, keep them online, and write down what we learned for whoever comes next.",
  },
];

export default function AboutPage() {
  return (
    <div className="shell">
      <h1 className="display pt-16 lg:pt-28">
        A few people,
        <br />
        working late
      </h1>

      <Art
        src="/art/awake.png"
        alt="A large dark building at night with a single window lit"
        ratio="3 / 1"
        eager
        className="mt-12 min-h-[11rem] w-full lg:mt-16"
      />

      <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12">
        <p className="text-[clamp(1.375rem,2.4vw,1.75rem)] leading-[1.45] text-pretty text-ink lg:col-span-7">
          {site.name} is a small collective of independent developers who grew up on cartridges, cheat codes and
          borrowed machines, and never quite got over how much could happen on a screen with so little in it.
        </p>
        <div className="space-y-5 lg:col-span-4 lg:col-start-9">
          <p>
            We make short games for the browser and publish them on itch.io. Some take a weekend, some take a season.
            None of them are trying to be your next hobby.
          </p>
          <p>
            Between releases we write about the work: palettes, pacing, sound, and the many good ideas that had to go.
          </p>
        </div>
      </div>

      <section aria-labelledby="manifesto" className="mt-24 lg:mt-36">
        <h2 id="manifesto" className="font-mono text-[1.0625rem] font-medium">
          What we hold to
        </h2>
        <dl className="mt-6 border-t border-line">
          {manifesto.map(({ line, note }) => (
            <div key={line} className="grid gap-x-8 gap-y-3 border-b border-line py-8 lg:grid-cols-12 lg:py-11">
              <dt className="font-mono text-[clamp(1.375rem,2.6vw,1.875rem)] leading-tight font-medium tracking-[-0.04em] text-ink lg:col-span-7">
                {line}
              </dt>
              <dd className="max-w-[34rem] text-pretty lg:col-span-5">{note}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-16 max-w-[36rem] text-[1.125rem] lg:mt-20">
        If that sounds like your kind of evening,{" "}
        <Link href="/games/" className="link">
          play something
        </Link>{" "}
        or{" "}
        <Link href="/contact/" className="link">
          write to us
        </Link>
        .
      </p>
    </div>
  );
}
