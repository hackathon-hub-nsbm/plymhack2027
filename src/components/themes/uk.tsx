"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function UkHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="uk-hero-backdrop pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 82% 54% at 50% -8%, rgba(0, 93, 172, 0.11) 0%, rgba(0, 93, 172, 0.03) 48%, transparent 74%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <g stroke="#005DAC" strokeOpacity="0.075" strokeWidth="1">
          <line x1="180" y1="0" x2="180" y2="900" />
          <line x1="720" y1="0" x2="720" y2="900" />
          <line x1="1260" y1="0" x2="1260" y2="900" />
          <line x1="0" y1="240" x2="1440" y2="240" />
          <line x1="0" y1="680" x2="1440" y2="680" />
        </g>
        <g
          stroke="#005DAC"
          strokeOpacity="0.1"
          strokeWidth="1.25"
          strokeLinecap="round"
        >
          <path d="M-40 610 C 260 545, 520 665, 840 600 C 1100 548, 1280 578, 1480 535" />
          <path d="M-40 650 C 290 590, 560 705, 875 642 C 1135 592, 1300 618, 1480 582" />
          <path
            d="M-40 692 C 320 638, 600 744, 910 684 C 1165 636, 1320 660, 1480 628"
            strokeOpacity="0.07"
          />
        </g>
        <circle
          cx="720"
          cy="420"
          r="320"
          stroke="#005DAC"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <circle
          cx="720"
          cy="420"
          r="460"
          stroke="#005DAC"
          strokeOpacity="0.045"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function UkFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  if (!card) return null;

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!card.ctaHref?.startsWith("#")) return;
    event.preventDefault();
    const target = document.getElementById(card.ctaHref.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label={card.heading}
      className="uk-faq-panel relative overflow-hidden rounded-2xl border border-[#d8e0e8] bg-[#f4f6f9] p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-[#005dac]"
      />
      <p className="text-sm font-semibold text-[#005dac] mb-1.5">
        {card.heading}
      </p>
      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#11161d] mb-2">
        {card.institution}
      </h3>
      <p className="text-sm text-[#4a5564] leading-relaxed mb-6">
        {card.location}
      </p>

      <dl className="divide-y divide-[#d8e0e8] border-y border-[#d8e0e8]">
        {card.facts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-baseline justify-between gap-4 py-3 text-sm"
          >
            <dt className="text-[#4a5564] font-medium shrink-0">
              {fact.label}
            </dt>
            <dd className="text-[#11161d] font-semibold text-right tabular-nums">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-col gap-3">
        {card.ctaLabel && card.ctaHref ? (
          <a
            href={card.ctaHref}
            onClick={handleCtaClick}
            className="btn-primary w-full !px-5 !py-3 !text-sm"
          >
            <span>{card.ctaLabel}</span>
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        ) : null}

        {card.websiteLabel && card.websiteHref ? (
          <a
            href={card.websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#005dac] hover:text-[#004480] py-1.5 rounded-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005dac]"
          >
            <span>Visit {card.websiteLabel}</span>
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        ) : null}
      </div>
    </aside>
  );
}

export function UkRewardMedal({ award }: { award: AwardItem }) {
  const palette =
    award.tier === "gold"
      ? {
          bg: "#FBF5DF",
          ring: "#C9A227",
          stroke: "#8F6A0E",
          inner: "#EFDD90",
        }
      : award.tier === "silver"
        ? {
            bg: "#EBF3FA",
            ring: "#005DAC",
            stroke: "#004480",
            inner: "#CFE2F4",
          }
        : {
            bg: "#EEF2F6",
            ring: "#64748B",
            stroke: "#334155",
            inner: "#CBD5E1",
          };

  return (
    <div
      className="flex size-full items-center justify-center rounded-full"
      style={{
        backgroundColor: palette.bg,
        border: `1.5px solid ${palette.ring}`,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        fill="none"
        className="size-12"
      >
        <path
          d="M16 14H48V31C48 42.5 40.5 50.5 32 54C23.5 50.5 16 42.5 16 31V14Z"
          fill={palette.inner}
          stroke={palette.stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M23 24H41M32 24V44"
          stroke={palette.stroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="34" r="4" fill={palette.stroke} />
      </svg>
    </div>
  );
}
