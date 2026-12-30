"use client";

import type { AwardItem, FaqCampusCard } from "@/data/site";

export function EgHeroBackdrop() {
  return null;
}

export function EgFaqSidePanel({ card }: { card?: FaqCampusCard }) {
  return card ? <div>{card.heading}</div> : null;
}

export function EgRewardMedal({ award }: { award: AwardItem }) {
  return (
    <span className="font-display tabular-nums text-2xl font-bold">
      {award.rank}
    </span>
  );
}
