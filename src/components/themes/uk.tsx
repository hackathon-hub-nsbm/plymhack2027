"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function UkHeroBackdrop() {
  return null;
}

export function UkFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  return card ? <div>{card.heading}</div> : null;
}

export function UkRewardMedal({ award }: { award: AwardItem }) {
  return (
    <span className="font-display tabular-nums text-2xl font-bold">
      {award.rank}
    </span>
  );
}
