import type { Metadata } from "next";
import Link from "next/link";
import { LatticeMark } from "@/components/LatticeMark";

export const metadata: Metadata = {
  title: "Privacy policy | PlymHack 2027",
  description:
    "How PlymHack 2027 collects, uses, and protects undergraduate team registration details.",
};

export default function PrivacyPage() {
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
          Legal notice
        </p>

        <h1 className="text-[clamp(1.75rem,4.5vw,2.85rem)] font-black title-gradient tracking-[-0.03em] leading-[1.08] mb-5">
          Privacy policy
        </h1>

        <p className="text-sm sm:text-base text-brand-paper/65 max-w-[65ch] leading-[1.7] mb-10">
          This policy explains how the PlymHack 2027 organizing team at
          Hackathon Hub NSBM and the University of Plymouth handles data
          submitted through this website.
        </p>

        <div className="space-y-8 text-sm sm:text-base text-brand-paper/75 leading-[1.7] max-w-[65ch]">
          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              Information we collect
            </h2>
            <p>
              When you register a team, we collect your team name, university
              name, and each member&apos;s full name, email address, and
              WhatsApp number. We also store a generated team code and session
              cookie so your team leader can sign back in to edit details.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              How we use your details
            </h2>
            <p>
              Organizers use this information to send one-time verification
              codes, confirm your team code for Devpost submissions, verify
              undergraduate eligibility across partner universities, and share
              event logistics before and during March 13, 2027.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              Enigma AI questions
            </h2>
            <p>
              Questions entered in the Ask Enigma AI chat box are processed to
              answer event queries from the official delegate booklet. Do not
              enter passwords, payment details, or sensitive personal records in
              the chat box.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-brand-paper tracking-[-0.02em]">
              Updates and data removal
            </h2>
            <p>
              Team leaders can update member records inside the Team portal at
              any time before registration closes. To withdraw a team or request
              record deletion after the event, contact the Hackathon Hub NSBM
              organizing committee through our official channels listed on the
              main page.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
