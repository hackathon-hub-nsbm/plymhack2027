"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function PkHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 76% 56% at 50% 0%, rgba(141, 198, 63, 0.14) 0%, rgba(0, 104, 56, 0.28) 44%, rgba(5, 59, 34, 0) 76%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.14)" }}
      />
      <div className="mx-auto hidden h-full max-w-7xl px-6 md:block md:px-8 lg:px-12">
        <div
          className="h-full w-full border-x"
          style={{ borderColor: "rgba(255, 255, 255, 0.06)" }}
        />
      </div>
    </div>
  );
}

export function PkFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  if (!card) return null;

  const handleCtaClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside className="pk-campus-card overflow-hidden rounded-2xl border border-[#d7e2dc] bg-[#f4f7f5]">
      <div className="h-[3px] w-full bg-[#053b22]" />
      <div className="p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#053b22]">
          {card.heading}
        </h3>
        <p className="mt-2 text-base font-semibold text-[#0e1f16]">
          {card.institution}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-[#465b50]">
          {card.location}
        </p>

        <dl className="mt-6 divide-y divide-[#d7e2dc] border-y border-[#d7e2dc]">
          {card.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
            >
              <dt className="font-medium text-[#465b50]">{fact.label}</dt>
              <dd className="text-right font-semibold tabular-nums text-[#0e1f16]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {card.ctaLabel && card.ctaHref ? (
            <a
              href={card.ctaHref}
              onClick={(event) => handleCtaClick(event, card.ctaHref ?? "")}
              className="btn-primary !px-6 !py-3 !text-sm"
            >
              <span>{card.ctaLabel}</span>
            </a>
          ) : null}

          {card.websiteLabel && card.websiteHref ? (
            <a
              href={card.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006838] underline-offset-4 transition-colors duration-200 hover:text-[#053b22] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006838]"
            >
              <span>{card.websiteLabel}</span>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

const MEDAL_STYLES: Record<
  AwardItem["tier"],
  { ring: string; innerFill: string; accent: string; numeral: string }
> = {
  gold: {
    ring: "#C89B3C",
    innerFill: "#FAF4E4",
    accent: "#9A6B16",
    numeral: "1",
  },
  silver: {
    ring: "#6A8276",
    innerFill: "#EEF3F0",
    accent: "#435B50",
    numeral: "2",
  },
  bronze: {
    ring: "#B5784B",
    innerFill: "#F6ECE4",
    accent: "#8A4F26",
    numeral: "3",
  },
};

export function PkRewardMedal({ award }: { award: AwardItem }) {
  const palette = MEDAL_STYLES[award.tier];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 88"
      fill="none"
      className="h-full w-full"
    >
      <circle
        cx="44"
        cy="44"
        r="39"
        stroke={palette.ring}
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />
      <circle
        cx="44"
        cy="44"
        r="31"
        fill={palette.innerFill}
        stroke={palette.ring}
        strokeWidth="2"
      />
      <polygon
        points="44,18 67,44 44,70 21,44"
        stroke={palette.ring}
        strokeWidth="1"
        strokeOpacity="0.4"
      />
      <text
        x="44"
        y="52"
        textAnchor="middle"
        fill={palette.accent}
        fontSize="26"
        fontWeight="700"
        fontFamily="var(--font-source-serif-4), Georgia, serif"
      >
        {palette.numeral}
      </text>
    </svg>
  );
}
