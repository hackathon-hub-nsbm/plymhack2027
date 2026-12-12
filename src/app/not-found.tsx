import type { Metadata } from "next";
import Link from "next/link";
import { LatticeMark } from "@/components/LatticeMark";

export const metadata: Metadata = {
  title: "Page not found | PlymHack 2027",
  description: "The requested PlymHack 2027 page could not be found.",
};

export default function NotFound() {
  return (
    <main className="relative min-h-dvh w-full bg-brand-black text-brand-paper flex flex-col items-center justify-center px-6 py-20 overflow-hidden riddler-halftone">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[130px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 154, 72, 0.42) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 w-full max-w-xl text-center flex flex-col items-center">
        <LatticeMark label="PlymHack 2027 logo" className="h-16 w-auto mb-8" />

        <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-brand-acid mb-3 tabular-nums">
          Error 404
        </p>

        <h1 className="text-[clamp(1.75rem,5vw,3rem)] font-black title-gradient tracking-[-0.03em] leading-[1.08] mb-5">
          Page not found
        </h1>

        <p className="text-sm sm:text-base text-brand-paper/65 max-w-[46ch] leading-relaxed mb-9">
          This route does not exist on the PlymHack 2027 site. Return to the
          main page to view the schedule, team registration, or event FAQ.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary !px-7 !py-3.5 !text-sm">
            Back to PlymHack 2027
          </Link>
          <Link
            href="/#register"
            className="btn-secondary !px-6 !py-3.5 !text-sm"
          >
            Go to registration
          </Link>
        </div>
      </div>
    </main>
  );
}
