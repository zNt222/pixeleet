import type { Metadata } from "next";
import Link from "next/link";
import { TitleBar } from "@/components/title-bar";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main data-sky className="grid min-h-[calc(100svh-var(--bar))] place-items-center p-4">
      <div className="window raised w-full max-w-[30rem] bg-chrome p-[3px]">
        <TitleBar icon="hazard" label="Error" />
        <div className="pressed mt-[3px] bg-pane px-6 py-8">
          <h1 className="text-[1.25rem] font-medium">File not found</h1>
          <p className="mt-2">There is no page at this address. Check it for typos, or start again from Home.</p>
          <Link href="/home/" className="button mt-6">
            Go to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
