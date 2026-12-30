"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSiteConfig } from "./SiteConfigProvider";
import { useSiteMedia } from "./SiteMediaProvider";

const BUBBLES = [
  { left: "4%", size: 4, duration: "7.2s", delay: "0s" },
  { left: "12%", size: 7, duration: "9.4s", delay: "1.4s" },
  { left: "21%", size: 3, duration: "6.1s", delay: "2.8s" },
  { left: "30%", size: 6, duration: "8.3s", delay: "0.6s" },
  { left: "40%", size: 8, duration: "10.0s", delay: "3.5s" },
  { left: "50%", size: 4, duration: "6.8s", delay: "4.9s" },
  { left: "60%", size: 5, duration: "7.6s", delay: "2.2s" },
  { left: "70%", size: 7, duration: "8.9s", delay: "5.6s" },
  { left: "80%", size: 4, duration: "6.4s", delay: "4.1s" },
  { left: "90%", size: 6, duration: "9.1s", delay: "3.0s" },
];

const MOBILE_MILESTONE_LEFT_VW = [95, 180, 265, 350, 445];
const MOBILE_BG_LEFT_VW = [72, 155, 240, 325, 405];

export function TimelineSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const { assets } = useSiteMedia();
  const mountainUrl = isComic ? assets[siteConfig.timeline.mountainKey] : null;
  const ruinsMidUrl = isComic ? assets[siteConfig.timeline.ruinsMidKey] : null;
  const ruinsEndUrl = isComic ? assets[siteConfig.timeline.ruinsEndKey] : null;

  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    updateViewport();
    updateProgress();

    window.addEventListener("resize", updateViewport);
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  const phase1End = 0.2;
  const phase2End = 0.86;
  const maxPanVw = isDesktop ? 180 : 395;

  let translateYVh = 0;
  let translateXVw = 0;
  let beamScaleX = 0;

  if (progress <= phase1End) {
    const t = progress / phase1End;
    translateYVh = -90 * t;
    translateXVw = 0;
    beamScaleX = 0;
  } else if (progress <= phase2End) {
    const t = (progress - phase1End) / (phase2End - phase1End);
    translateYVh = -90;
    translateXVw = -maxPanVw * t;
    beamScaleX = t;
  } else {
    const t = (progress - phase2End) / (1 - phase2End);
    translateYVh = -90 - 10 * t;
    translateXVw = -maxPanVw;
    beamScaleX = 1;
  }

  const beamStartVw = isDesktop ? 50 : 60;
  const beamWidthVw = isDesktop ? 180 : 360;
  const beamHeadVw = beamStartVw + beamWidthVw * beamScaleX;

  const handleSkip = () => {
    const rewards = document.getElementById("rewards");
    if (rewards) {
      rewards.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="bg-brand-black w-full relative h-[500vh] lg:h-[900vh]"
    >
      <div
        className={`timeline-stage sticky top-0 h-dvh w-full overflow-hidden ${
          isComic ? "riddler-halftone" : ""
        }`}
      >
        {isComic ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden"
          >
            {BUBBLES.map((bubble) => (
              <span
                key={`${bubble.left}-${bubble.delay}`}
                className="absolute rotate-45"
                style={{
                  left: bubble.left,
                  bottom: "-5%",
                  width: `${bubble.size}px`,
                  height: `${bubble.size}px`,
                  background: "rgba(137, 217, 87, 0.1)",
                  border: "1px solid rgba(137, 217, 87, 0.16)",
                  animation: `rise ${bubble.duration} ease-in ${bubble.delay} infinite`,
                }}
              />
            ))}
          </div>
        ) : null}

        <div
          className="absolute top-0 left-0 will-change-transform"
          style={{
            width: isDesktop ? "420vw" : "580vw",
            height: "200dvh",
            transform: `translate3d(${translateXVw}vw, ${translateYVh}dvh, 0)`,
          }}
        >
          <div className="absolute left-0 top-[14dvh] w-[100vw] flex flex-col items-center text-center px-6 z-30">
            <h2 className="text-[clamp(1.7rem,5.2vw,3.1rem)] md:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06] mb-4">
              {siteConfig.timeline.heading}
            </h2>
            <p
              className="font-normal leading-relaxed text-brand-paper/65 max-w-[48ch]"
              style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.12rem)" }}
            >
              {siteConfig.timeline.subtitleLine1}
              <br />
              {siteConfig.timeline.subtitleLine2}
            </p>
          </div>

          {isComic ? (
            mountainUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: "-10vw",
                  top: 0,
                  width: "120vw",
                  height: "230dvh",
                  zIndex: 20,
                  WebkitMaskImage:
                    "linear-gradient(transparent 0%, transparent 14%, black 32%, black 78%, transparent 92%)",
                  maskImage:
                    "linear-gradient(transparent 0%, transparent 14%, black 32%, black 78%, transparent 92%)",
                }}
              >
                <div
                  className="relative w-full h-full"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to right, black 0%, black 82%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to right, black 0%, black 82%, transparent 100%)",
                  }}
                >
                  <Image
                    src={mountainUrl}
                    alt=""
                    fill
                    className="w-full h-full object-cover object-top"
                    sizes="120vw"
                  />
                </div>
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-[48dvh] h-[54dvh] w-[100vw] flex items-center justify-center z-[5]"
              >
                <div className="size-64 md:size-80 rounded-full border border-brand-acid/15 flex items-center justify-center relative">
                  <div className="size-48 md:size-60 rounded-full border border-dashed border-brand-emerald/25 flex items-center justify-center">
                    <span className="font-display text-7xl md:text-8xl font-black text-brand-acid/45">
                      ?
                    </span>
                  </div>
                </div>
              </div>
            )
          ) : null}

          {isComic && ruinsMidUrl ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{
                left: isDesktop ? "94vw" : "165vw",
                top: "116dvh",
                height: "80dvh",
                width: isDesktop ? "58vw" : "120vw",
                zIndex: 3,
                WebkitMaskImage:
                  "linear-gradient(transparent 0%, black 22%, black 92%, transparent 100%)",
                maskImage:
                  "linear-gradient(transparent 0%, black 22%, black 92%, transparent 100%)",
              }}
            >
              <div
                className="relative w-full h-full"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)",
                }}
              >
                <Image
                  src={ruinsMidUrl}
                  alt=""
                  fill
                  className="object-cover object-bottom"
                  style={{ filter: "brightness(0.68) contrast(1.12)" }}
                  sizes="60vw"
                />
              </div>
            </div>
          ) : null}

          {isComic ? (
            ruinsEndUrl ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: isDesktop ? "166vw" : "305vw",
                  top: "88dvh",
                  height: "118dvh",
                  width: isDesktop ? "140vw" : "230vw",
                  zIndex: 3,
                  WebkitMaskImage:
                    "linear-gradient(transparent 0%, black 22%, black 100%)",
                  maskImage:
                    "linear-gradient(transparent 0%, black 22%, black 100%)",
                }}
              >
                <div
                  className="relative w-full h-full"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
                  }}
                >
                  <Image
                    src={ruinsEndUrl}
                    alt=""
                    fill
                    className="object-contain object-bottom"
                    style={{ filter: "brightness(0.64) contrast(1.12)" }}
                    sizes="140vw"
                  />
                </div>
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex items-center justify-center"
                style={{
                  left: isDesktop ? "230vw" : "445vw",
                  top: "140dvh",
                  transform: "translate(-50%, -50%)",
                  zIndex: 2,
                }}
              >
                <div
                  className="w-[380px] h-[380px] md:w-[540px] md:h-[540px] rounded-full blur-[90px]"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(137, 217, 87, 0.22) 0%, rgba(34, 154, 72, 0.14) 50%, transparent 72%)",
                  }}
                />
              </div>
            )
          ) : null}

          {isComic
            ? siteConfig.timeline.milestones.map((milestone, index) => {
                const bgUrl = assets[milestone.bgAssetKey];
                if (!bgUrl) return null;
                const bgLeft = isDesktop
                  ? milestone.bgLeftVw
                  : (MOBILE_BG_LEFT_VW[index] ?? milestone.bgLeftVw);
                return (
                  <div
                    key={`bg-${milestone.title}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute"
                    style={{
                      left: `${bgLeft}vw`,
                      top: "92dvh",
                      width: isDesktop ? "42vw" : "75vw",
                      height: "96dvh",
                      zIndex: 2,
                      opacity: 0.18,
                      WebkitMaskImage:
                        "radial-gradient(55% 55%, rgb(0, 0, 0) 26%, transparent 74%)",
                      maskImage:
                        "radial-gradient(55% 55%, rgb(0, 0, 0) 26%, transparent 74%)",
                    }}
                  >
                    <Image
                      src={bgUrl}
                      alt=""
                      fill
                      className="object-cover object-center"
                      style={{
                        filter:
                          "grayscale(0.35) brightness(0.62) contrast(1.02) blur(2px)",
                      }}
                      sizes="42vw"
                    />
                  </div>
                );
              })
            : null}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-[178dvh] w-full h-[62dvh] z-[4]"
            style={{
              background: "var(--timeline-bottom-fade)",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[140dvh] h-[3px] z-[1]"
            style={{
              left: `${beamStartVw}vw`,
              width: `${beamWidthVw}vw`,
              background: "var(--timeline-rail)",
            }}
          >
            <div
              className="h-full w-full"
              style={{
                transformOrigin: "left center",
                transform: `scaleX(${beamScaleX})`,
                background: "var(--timeline-beam)",
                boxShadow: "var(--timeline-beam-shadow)",
              }}
            />
          </div>

          {siteConfig.timeline.milestones.map((milestone, index) => {
            const leftVw = isDesktop
              ? milestone.leftVw
              : (MOBILE_MILESTONE_LEFT_VW[index] ?? milestone.leftVw);
            const reached = beamHeadVw >= leftVw - 6;

            if (milestone.isGrandFinal) {
              return (
                <div key={milestone.title}>
                  <div
                    className="absolute flex flex-col items-center text-center transition-opacity duration-500"
                    style={{
                      left: `${leftVw}vw`,
                      top: "140dvh",
                      marginTop: "-68px",
                      width: "280px",
                      maxWidth: "330px",
                      transform: "translateX(-50%)",
                      zIndex: 35,
                      opacity: reached ? 1 : 0.45,
                    }}
                  >
                    <span className="font-mono tabular-nums text-[11px] font-bold tracking-[0.2em] uppercase text-brand-acid mb-2">
                      {milestone.caseNumber}
                    </span>
                    <h3
                      className="timeline-final-title text-2xl md:text-3xl font-black mb-3 leading-tight tracking-[-0.02em]"
                      style={{
                        background: "var(--timeline-final-gradient)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        filter: "var(--timeline-final-shadow)",
                      }}
                    >
                      {milestone.title}
                    </h3>
                    <p
                      className={`text-xs md:text-sm text-brand-paper/85 font-normal leading-relaxed ${
                        isComic
                          ? "[text-shadow:0_2px_16px_rgba(3,8,5,0.95)]"
                          : ""
                      }`}
                    >
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            }

            const isAbove = milestone.position === "above";

            return (
              <div key={milestone.title}>
                <div
                  aria-hidden="true"
                  className="absolute rounded-full transition-all duration-500"
                  style={{
                    left: `calc(11px + ${leftVw}vw)`,
                    top: "140dvh",
                    width: "12px",
                    height: "12px",
                    transform: "translate(-50%, -50%)",
                    zIndex: 30,
                    background: reached
                      ? "var(--timeline-dot-active)"
                      : "var(--timeline-dot-idle)",
                    boxShadow: reached
                      ? "var(--timeline-dot-shadow-active)"
                      : "var(--timeline-dot-shadow-idle)",
                  }}
                />
                <div
                  className="absolute transition-opacity duration-500"
                  style={{
                    left: `${leftVw}vw`,
                    ...(isAbove
                      ? { bottom: "60dvh", paddingBottom: "22px" }
                      : { top: "140dvh", paddingTop: "22px" }),
                    width: "230px",
                    maxWidth: "260px",
                    zIndex: 35,
                    opacity: reached ? 1 : 0.4,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute"
                    style={{
                      left: "10px",
                      width: "2px",
                      height: "16px",
                      ...(isAbove ? { bottom: 0 } : { top: 0 }),
                      background: reached
                        ? "var(--timeline-stem-active)"
                        : "var(--timeline-stem-idle)",
                    }}
                  />
                  <span className="font-mono tabular-nums block text-[11px] font-bold tracking-[0.18em] uppercase text-brand-acid mb-1.5">
                    {milestone.caseNumber}
                  </span>
                  <h3
                    className={`text-lg md:text-xl font-extrabold text-brand-paper mb-2 leading-snug tracking-[-0.02em] ${
                      isComic ? "[text-shadow:0_2px_16px_rgba(3,8,5,0.95)]" : ""
                    }`}
                  >
                    {milestone.title}
                  </h3>
                  <p
                    className={`text-xs md:text-sm text-brand-paper/78 font-normal leading-relaxed ${
                      isComic ? "[text-shadow:0_2px_16px_rgba(3,8,5,0.95)]" : ""
                    }`}
                  >
                    {milestone.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-panel/90 hover:bg-brand-moss backdrop-blur-md border border-brand-acid/30 text-brand-paper shadow-[var(--shadow-soft)] transition-all duration-200 active:scale-[0.98] group cursor-pointer pointer-events-auto text-xs sm:text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-acid"
        >
          <span>{siteConfig.timeline.skipLabel}</span>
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
            className="transition-transform duration-300 group-hover:translate-x-0.5 text-brand-acid"
          >
            <polyline points="13 17 18 12 13 7" />
            <polyline points="6 17 11 12 6 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
