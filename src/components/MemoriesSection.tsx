"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { type MemoryItem, siteConfig } from "@/data/site";

const MOBILE_INITIAL_INDICES = [5, 6, 7, 0, 1];

export function MemoriesSection() {
  const [lightboxItem, setLightboxItem] = useState<MemoryItem | null>(null);
  const [rotationStep, setRotationStep] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRotationStep((prev) => (prev + 1) % siteConfig.memories.items.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxItem]);

  const total = siteConfig.memories.items.length;
  const mobileItems = MOBILE_INITIAL_INDICES.map(
    (baseIdx) => siteConfig.memories.items[(baseIdx + rotationStep) % total],
  );

  const handleCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("oc");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="memories"
      className="relative w-full bg-[#010814] pt-12 pb-10 md:py-20 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="whitespace-nowrap text-[clamp(1.1rem,4.8vw,2.5rem)] md:text-5xl lg:text-6xl font-extrabold title-gradient tracking-tight leading-[1.05] mb-6 uppercase">
            {siteConfig.memories.heading}
          </h2>
          <p className="text-white/50 text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed">
            {siteConfig.memories.subtitle}
          </p>
        </div>

        <div className="hidden md:grid grid-cols-6 gap-4 auto-rows-[210px]">
          {siteConfig.memories.items.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`${
                item.featuredDesktop ? "col-span-2 row-span-2" : "col-span-2"
              } group relative rounded-2xl md:rounded-3xl overflow-hidden border border-white/5 shadow-xl cursor-pointer text-left`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-all duration-700 grayscale-0 md:grayscale md:group-hover:grayscale-0 md:group-hover:scale-105"
                sizes="(max-width: 1280px) 33vw, 420px"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-t from-[#010814] via-[#010814]/20 to-transparent opacity-90 md:via-transparent md:opacity-70 md:group-hover:opacity-90 transition-opacity duration-300 pointer-events-none"
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 md:p-6 transition-all duration-300 opacity-100 translate-y-0 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0">
                <h3 className="text-base md:text-xl font-extrabold text-white mb-1 leading-tight">
                  {item.title}
                </h3>
                <p className="text-white/70 text-xs md:text-sm font-light leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 auto-rows-[160px] md:hidden">
          {mobileItems.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`${
                idx === 0 ? "col-span-2" : "col-span-1"
              } group relative rounded-2xl overflow-hidden border border-white/5 shadow-xl cursor-pointer text-left`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-opacity duration-700"
                sizes={idx === 0 ? "100vw" : "50vw"}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-t from-[#010814] via-[#010814]/25 to-transparent opacity-90 pointer-events-none"
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-4">
                <h3 className="text-base font-extrabold text-white mb-1 leading-tight">
                  {item.title}
                </h3>
                <p className="text-white/70 text-xs font-light leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-14 md:mt-16 text-center flex flex-col items-center">
          <p className="text-xl text-white font-medium mb-8 max-w-xl">
            {siteConfig.memories.ctaPrompt}
          </p>
          <a
            href={siteConfig.memories.ctaHref}
            onClick={handleCtaClick}
            className="btn-primary cursor-pointer"
          >
            <span>{siteConfig.memories.ctaLabel}</span>
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {lightboxItem && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
            >
              <button
                type="button"
                aria-label="Close fullscreen preview backdrop"
                onClick={() => setLightboxItem(null)}
                className="absolute inset-0 cursor-zoom-out"
              />
              <button
                type="button"
                aria-label="Close fullscreen memory"
                onClick={() => setLightboxItem(null)}
                className="absolute top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 p-3 rounded-full backdrop-blur-md transition-all cursor-pointer z-50"
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="relative z-20 flex flex-col items-center max-w-5xl w-full pointer-events-none">
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  width={1600}
                  height={1067}
                  className="max-w-full max-h-[82vh] w-auto h-auto object-contain rounded-lg shadow-2xl pointer-events-auto"
                />
                <div className="mt-4 text-center">
                  <h3 className="text-lg font-bold text-white">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-white/60 font-light">
                    {lightboxItem.caption}
                  </p>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
