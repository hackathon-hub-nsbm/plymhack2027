"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function EgHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 58% at 50% 18%, rgba(8, 103, 178, 0.42) 0%, rgba(16, 35, 71, 0.16) 52%, transparent 78%), linear-gradient(180deg, #091630 0%, #102347 48%, #163269 100%)",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-50"
      >
        <defs>
          <pattern
            id="eg-architectural-grid"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 96 0 L 0 0 0 96"
              stroke="#FFFFFF"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient
            id="eg-delta-stroke"
            x1="720"
            y1="110"
            x2="720"
            y2="820"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#3D9BE9" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#F58220" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#eg-architectural-grid)" />

        <polygon
          points="720,96 1220,860 220,860"
          stroke="url(#eg-delta-stroke)"
          strokeWidth="1.25"
        />
        <polygon
          points="720,178 1126,804 314,804"
          stroke="#FFFFFF"
          strokeOpacity="0.07"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="620"
          x2="1440"
          y2="620"
          stroke="#FFFFFF"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <line
          x1="720"
          y1="0"
          x2="720"
          y2="900"
          stroke="#FFFFFF"
          strokeOpacity="0.05"
          strokeWidth="1"
        />
      </svg>

      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 h-[340px] w-[min(92vw,960px)] rounded-full blur-[120px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 130, 32, 0.45) 0%, rgba(8, 103, 178, 0.28) 48%, transparent 74%)",
        }}
      />

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#0867B2] via-[#F58220] to-[#0867B2] opacity-85" />
    </div>
  );
}

export function EgFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  if (!card) return null;

  const handleAnchorClick = (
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
    <aside className="rounded-2xl overflow-hidden bg-white border border-[#102347]/14 shadow-[0_16px_40px_rgba(16,35,71,0.1)]">
      <div className="relative bg-[#102347] px-6 py-6 sm:px-7 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-[#F58220]"
        />
        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white leading-snug">
          {card.heading}
        </h3>
        <p className="mt-2 text-sm font-semibold text-[#F7C66E]">
          {card.institution}
        </p>
        <p className="mt-1 text-sm text-white/80 leading-relaxed">
          {card.location}
        </p>
      </div>

      <div className="p-6 sm:p-7">
        <dl className="divide-y divide-[#102347]/10">
          {card.facts.map((fact) => (
            <div
              key={fact.label}
              className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
            >
              <dt className="text-sm font-medium text-[#425574]">
                {fact.label}
              </dt>
              <dd className="text-sm font-semibold text-[#102347] text-right tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 pt-5 border-t border-[#102347]/12 flex flex-col gap-3">
          {card.ctaLabel && card.ctaHref ? (
            <a
              href={card.ctaHref}
              onClick={(e) => handleAnchorClick(e, card.ctaHref as string)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0867B2] hover:bg-[#065799] text-white px-5 py-3 text-sm font-semibold transition-[background-color,transform] duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0867B2]"
            >
              <span>{card.ctaLabel}</span>
              <svg
                aria-hidden="true"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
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
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#102347]/20 bg-[#F6F8FB] hover:bg-[#E8EEF6] hover:border-[#0867B2]/45 text-[#102347] px-5 py-2.5 text-sm font-semibold transition-[background-color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0867B2]"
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

export function EgRewardMedal({ award }: { award: AwardItem }) {
  const rankDigit =
    award.tier === "gold" ? "1" : award.tier === "silver" ? "2" : "3";

  const palette =
    award.tier === "gold"
      ? {
          outerRing: "#F58220",
          innerRing: "#F7C66E",
          coreFill: "#0B1B3A",
          ribbonFill: "#F58220",
          digitFill: "#FFFFFF",
        }
      : award.tier === "silver"
        ? {
            outerRing: "#0867B2",
            innerRing: "#3D9BE9",
            coreFill: "#EBF3FB",
            ribbonFill: "#0867B2",
            digitFill: "#0867B2",
          }
        : {
            outerRing: "#2F4E7A",
            innerRing: "#5E7CA6",
            coreFill: "#EEF3F9",
            ribbonFill: "#2F4E7A",
            digitFill: "#2F4E7A",
          };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      fill="none"
      className="h-full w-full"
    >
      <path
        d="M34 68L28 90L40 83L48 91L56 83L68 90L62 68"
        fill={palette.ribbonFill}
        fillOpacity="0.2"
        stroke={palette.outerRing}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        cx="48"
        cy="42"
        r="34"
        fill={palette.coreFill}
        stroke={palette.outerRing}
        strokeWidth="2.5"
      />
      <circle
        cx="48"
        cy="42"
        r="27"
        stroke={palette.innerRing}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <polygon
        points="48,18 68,54 28,54"
        stroke={palette.innerRing}
        strokeOpacity="0.32"
        strokeWidth="1.25"
        fill="none"
      />
      <text
        x="48"
        y="50"
        textAnchor="middle"
        fill={palette.digitFill}
        fontSize="26"
        fontWeight="800"
        fontFamily="var(--font-poppins), system-ui, sans-serif"
      >
        {rankDigit}
      </text>
    </svg>
  );
}
