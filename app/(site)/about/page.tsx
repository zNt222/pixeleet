import type { Metadata } from "next";
import Link from "next/link";
import { Window } from "@/components/window";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are: gamers, active since the early 1990s.",
};

const properties = [
  ["Type", "Collective of gamers"],
  ["Active since", "Early 1990s"],
  ["Runs on", "Enthusiasm"],
  ["Programmers", "0"],
];

const beliefs = [
  ["Play first", "We talk about games because we play them. Everything here starts with a controller, a mouse or a coin."],
  ["Pass it on", "A trick is worth more once someone else knows it. If we figured something out, we write it down."],
  ["No gatekeeping", "You didn't have to be there. Ask the obvious question, we asked it too."],
  ["Old and new", "The past is not better, only further away. We care about both ends of the shelf."],
];

export default function AboutPage() {
  return (
    <Window icon="computer" label="Society Properties">
      <h1 className="max-w-[44rem] text-[clamp(1.875rem,5vw,3rem)] leading-[1.12] font-normal tracking-[-0.055em]">
        We are gamers, and have been since the early nineties
      </h1>

      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-14">
        <div className="space-y-5 text-[1.125rem] text-pretty">
          <p>
            {site.name} is a collective of enthusiasts who grew up with cartridges, floppy disks and arcade cabinets,
            and never stopped. Consoles changed, screens got thinner, and we kept playing.
          </p>
          <p>
            Along the way we picked up a lot: stories, shortcuts, repairs, strong opinions. This is where we share it.
          </p>
          <p>
            We are not programmers. When we put a game together, we do it as players, making the thing we wanted to play.
            You can{" "}
            <Link href="/games/" className="link">
              try it here
            </Link>
            .
          </p>
        </div>

        <dl className="self-start border border-line bg-well px-5 py-3 text-[0.9375rem]">
          {properties.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6 border-b border-line py-2.5 last:border-0">
              <dt className="font-mono text-faint">{label}</dt>
              <dd className="text-right text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <dl className="mt-14 border-t border-line">
        {beliefs.map(([title, text]) => (
          <div key={title} className="grid gap-x-10 gap-y-1.5 border-b border-line py-6 md:grid-cols-[14rem_minmax(0,1fr)]">
            <dt className="font-mono text-[1.0625rem] text-ink">{title}</dt>
            <dd className="max-w-[36rem] text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
    </Window>
  );
}
