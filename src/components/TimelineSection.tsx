"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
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
  const { assets } = useSiteMedia();
  const mountainUrl = assets[siteConfig.timeline.mountainKey];
  const ruinsMidUrl = assets[siteConfig.timeline.ruinsMidKey];
  const ruinsEndUrl = assets[siteConfig.timeline.ruinsEndKey];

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
      <div className="sticky top-0 h-screen w-full overflow-hidden riddler-halftone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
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
                background: "rgba(143, 227, 82, 0.1)",
                border: "1px solid rgba(143, 227, 82, 0.16)",
                animation: `rise ${bubble.duration} ease-in ${bubble.delay} infinite`,
              }}
            />
          ))}
        </div>

        <div
          className="absolute top-0 left-0 will-change-transform"
          style={{
            width: isDesktop ? "420vw" : "580vw",
            height: "200vh",
            transform: `translate3d(${translateXVw}vw, ${translateYVh}vh, 0)`,
          }}
        >
          <div
            className="absolute left-0 w-[100vw] flex flex-col items-center text-center px-6 z-30"
            style={{ top: "14vh" }}
          >
            <h2 className="whitespace-nowrap text-[clamp(1.6rem,5.5vw,3.1rem)] md:text-5xl font-black title-gradient tracking-tight uppercase mb-4">
              {siteConfig.timeline.heading}
            </h2>
            <p
              className="font-normal leading-relaxed text-brand-paper/60"
              style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.12rem)" }}
            >
              {siteConfig.timeline.subtitleLine1}
              <br />
              {siteConfig.timeline.subtitleLine2}
            </p>
          </div>

          {mountainUrl ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{
                left: "-10vw",
                top: 0,
                width: "120vw",
                height: "230vh",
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
              className="pointer-events-none absolute left-0 w-[100vw] flex items-center justify-center"
              style={{ top: "48vh", height: "54vh", zIndex: 5 }}
            >
              <div className="size-64 md:size-80 rounded-full border border-brand-acid/15 flex items-center justify-center relative">
                <div className="size-48 md:size-60 rounded-full border border-dashed border-brand-emerald/25 flex items-center justify-center">
                  <span className="font-display text-7xl md:text-8xl font-black text-brand-crimson/55">
                    ?
                  </span>
                </div>
              </div>
            </div>
          )}

          {ruinsMidUrl ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{
                left: isDesktop ? "94vw" : "165vw",
                top: "116vh",
                height: "80vh",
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

          {ruinsEndUrl ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={{
                left: isDesktop ? "166vw" : "305vw",
                top: "88vh",
                height: "118vh",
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
                top: "140vh",
                transform: "translate(-50%, -50%)",
                zIndex: 2,
              }}
            >
              <div
                className="w-[380px] h-[380px] md:w-[540px] md:h-[540px] rounded-full blur-[90px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212, 155, 56, 0.22) 0%, rgba(34, 154, 72, 0.14) 50%, transparent 72%)",
                }}
              />
            </div>
          )}

          {siteConfig.timeline.milestones.map((milestone, index) => {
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
                  top: "92vh",
                  width: isDesktop ? "42vw" : "75vw",
                  height: "96vh",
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
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: 0,
              top: "178vh",
              width: "100%",
              height: "62vh",
              background:
                "linear-gradient(transparent 0%, #060a07 28%, #060a07 100%)",
              zIndex: 4,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: `${beamStartVw}vw`,
              top: "140vh",
              width: `${beamWidthVw}vw`,
              height: "3px",
              background: "rgba(143, 227, 82, 0.16)",
              zIndex: 1,
            }}
          >
            <div
              className="h-full w-full"
              style={{
                transformOrigin: "left center",
                transform: `scaleX(${beamScaleX})`,
                background:
                  "linear-gradient(90deg, transparent, #229a48 48%, #8fe352 88%, #eef2e8)",
                boxShadow:
                  "rgba(143, 227, 82, 0.55) 0px 0px 20px 5px, rgba(34, 154, 72, 0.25) 0px 0px 40px 10px",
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
                      top: "140vh",
                      marginTop: "-68px",
                      width: "280px",
                      maxWidth: "330px",
                      transform: "translateX(-50%)",
                      zIndex: 35,
                      opacity: reached ? 1 : 0.45,
                    }}
                  >
                    <span className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-brand-crimson mb-2">
                      {milestone.caseNumber}
                    </span>
                    <h3
                      className="text-2xl md:text-3xl font-black mb-3 leading-tight uppercase"
                      style={{
                        background:
                          "linear-gradient(135deg, #d49b38 0%, #eef2e8 50%, #8fe352 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        filter:
                          "drop-shadow(0 0 20px rgba(212, 155, 56, 0.45))",
                      }}
                    >
                      {milestone.title}
                    </h3>
                    <p className="text-xs md:text-sm text-brand-paper/85 font-normal leading-relaxed [text-shadow:0_2px_16px_rgba(6,10,7,0.95)]">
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
                    top: "140vh",
                    width: "12px",
                    height: "12px",
                    transform: "translate(-50%, -50%)",
                    zIndex: 30,
                    background: reached
                      ? "#8fe352"
                      : "rgba(143, 227, 82, 0.25)",
                    boxShadow: reached
                      ? "0 0 16px 4px rgba(143, 227, 82, 0.8)"
                      : "0 0 8px rgba(34, 154, 72, 0.25)",
                  }}
                />
                <div
                  className="absolute transition-opacity duration-500"
                  style={{
                    left: `${leftVw}vw`,
                    ...(isAbove
                      ? { bottom: "60vh", paddingBottom: "22px" }
                      : { top: "140vh", paddingTop: "22px" }),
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
                        ? "rgba(143, 227, 82, 0.8)"
                        : "rgba(143, 227, 82, 0.22)",
                    }}
                  />
                  <span className="font-mono block text-[11px] font-bold tracking-[0.2em] uppercase text-brand-acid mb-1.5">
                    {milestone.caseNumber}
                  </span>
                  <h3 className="text-lg md:text-xl font-extrabold text-brand-paper mb-2 leading-snug [text-shadow:0_2px_16px_rgba(6,10,7,0.95)]">
                    {milestone.title}
                  </h3>
                  <p className="text-xs md:text-sm text-brand-paper/75 font-normal leading-relaxed [text-shadow:0_2px_16px_rgba(6,10,7,0.95)]">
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
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-panel/90 hover:bg-brand-moss backdrop-blur-md border border-brand-acid/30 text-brand-paper shadow-[0_0_20px_rgba(6,10,7,0.85)] transition-all group cursor-pointer pointer-events-auto text-xs sm:text-sm font-semibold"
        >
          <span>{siteConfig.timeline.skipLabel}</span>
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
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
