"use client";

import { useEffect, useState } from "react";

const CIRCUMFERENCE = 2 * Math.PI * 22.75;

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const nearFooter =
        scrollTop + window.innerHeight >=
        document.documentElement.scrollHeight - 240;
      setProgress(ratio);
      setVisible(scrollTop > 300 && !nearFooter);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      className={`scroll-to-top fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[var(--z-floating)] size-12 flex items-center justify-center rounded-full bg-brand-black/85 backdrop-blur-md shadow-[var(--shadow-elevated)] group border border-brand-acid/22 hover:bg-brand-emerald/25 active:scale-95 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-acid ${
        visible
          ? "opacity-100 scale-100 pointer-events-auto"
          : "opacity-0 scale-90 pointer-events-none"
      }`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 -rotate-90"
        width="48"
        height="48"
        viewBox="0 0 48 48"
      >
        <circle
          className="text-brand-paper/10"
          strokeWidth="2.5"
          stroke="currentColor"
          fill="transparent"
          r="22.75"
          cx="24"
          cy="24"
        />
        <circle
          className="text-brand-acid transition-all duration-150 ease-out"
          strokeWidth="2.5"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="22.75"
          cx="24"
          cy="24"
        />
      </svg>

      <svg
        aria-hidden="true"
        className="w-5 h-5 text-brand-paper/80 group-hover:text-brand-paper transition-all relative z-10 group-hover:-translate-y-0.5 duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
