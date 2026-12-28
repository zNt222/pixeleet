import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="shell flex min-h-dvh flex-col justify-center py-20">
      <h1 className="display">This door is locked</h1>
      <p className="mt-6 max-w-[30rem] text-[1.125rem]">
        There is no page at this address. It may have moved, or it may never have been here.
      </p>
      <div className="mt-10">
        <Link href="/home/" className="button">
          Go to Home
        </Link>
      </div>
    </main>
  );
}
