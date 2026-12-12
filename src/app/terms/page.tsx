import type { Metadata } from "next";
import Link from "next/link";
import { LatticeMark } from "@/components/LatticeMark";

export const metadata: Metadata = {
  title: "Terms of participation | PlymHack 2027",
  description:
    "Participation rules, eligibility requirements, and code of conduct for PlymHack 2027.",
};

export default function TermsPage() {
  return (
    <main className="relative min-h-dvh w-full bg-brand-black text-brand-paper px-6 md:px-8 lg:px-12 py-16 md:py-24 overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between gap-4 pb-8 mb-10 border-b border-brand-acid/15">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-medium text-brand-paper/75 hover:text-brand-paper transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid rounded-lg"
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to PlymHack 2027</span>
          </Link>

          <LatticeMark label="PlymHack 2027 logo" className="h-9 w-auto" />
        </div>

        <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-brand-acid mb-3">
          Competition rules
        </p>

        <h1 className="text-[clamp(1.75rem,4.5vw,2.85rem)] font-black title-gradient tracking-[-0.03em] leading-[1.08] mb-5">
          Terms of participation
        </h1>

        <p className="text-sm sm:text-base text-brand-paper/65 max-w-[65ch] leading-[1.7] mb-10">
          By registering a team for PlymHack 2027, every member agrees to follow
          the participation rules below across all host sites.
        </p>

        <div className="space-y-8 text-sm sm:text-base text-brand-paper/75 leading-[1.7] max-w-[65ch]">
          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              Eligibility and team size
            </h2>
            <p>
              Participants must be enrolled undergraduates at the University of
              Plymouth or a participating partner university in the UK, Sri
              Lanka, Egypt, Malaysia, or Pakistan. Each team must have 3 to 4
              members, and each student may join only one team.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              Original work during the 24-hour sprint
            </h2>
            <p>
              All project code and designs submitted for judging must be built
              during the 24-hour sprint starting on March 13, 2027 after the
              theme announcement. Teams may use public open-source libraries,
              APIs, and frameworks as long as they credit them clearly in the
              Devpost repository.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              Code of conduct
            </h2>
            <p>
              Participants, mentors, and organizers must treat everyone with
              respect both on campus and in online channels. Harassment,
              plagiarism, or tampering with other teams&apos; work results in
              immediate disqualification.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              Judging decisions
            </h2>
            <p>
              Judges review all qualifying Devpost submissions between March 13
              and March 20, 2027 based on theme fit, code quality, user
              experience, and presentation clarity. The judging panel&apos;s
              decisions are final.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
