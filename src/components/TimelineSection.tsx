"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

const BUBBLES = [
  { left: "3%", size: 5, duration: "7.2s", delay: "0s" },
  { left: "10%", size: 9, duration: "9.4s", delay: "1.4s" },
  { left: "17%", size: 3, duration: "6.1s", delay: "2.8s" },
  { left: "24%", size: 7, duration: "8.3s", delay: "0.6s" },
  { left: "31%", size: 11, duration: "10.0s", delay: "3.5s" },
  { left: "38%", size: 5, duration: "6.8s", delay: "4.9s" },
  { left: "45%", size: 3, duration: "5.5s", delay: "1.1s" },
  { left: "52%", size: 9, duration: "8.9s", delay: "5.6s" },
  { left: "59%", size: 7, duration: "7.6s", delay: "2.2s" },
  { left: "66%", size: 5, duration: "6.4s", delay: "6.4s" },
  { left: "73%", size: 11, duration: "9.8s", delay: "0.9s" },
  { left: "80%", size: 3, duration: "5.9s", delay: "4.1s" },
  { left: "87%", size: 7, duration: "8.1s", delay: "7.2s" },
  { left: "94%", size: 9, duration: "9.1s", delay: "3.0s" },
];

const MOBILE_MILESTONE_LEFT_VW = [100, 175, 250, 325, 420];
const MOBILE_BG_LEFT_VW = [74, 149, 224, 299, 370];

export function TimelineSection() {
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
  const maxPanVw = isDesktop ? 180 : 370;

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
      className="bg-[#010814] w-full relative h-[500vh] lg:h-[900vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {BUBBLES.map((bubble) => (
            <span
              key={`${bubble.left}-${bubble.delay}`}
              className="absolute rounded-full"
              style={{
                left: bubble.left,
                bottom: "-5%",
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                background: "rgba(91, 184, 255, 0.07)",
                border: "1px solid rgba(91, 184, 255, 0.09)",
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
            className="absolute left-0 w-[100vw] flex flex-col items-center text-center px-6 z-10"
            style={{ top: "12vh" }}
          >
            <h2 className="whitespace-nowrap text-[clamp(1.6rem,5.5vw,3.1rem)] md:text-5xl font-extrabold title-gradient tracking-tight uppercase mb-4">
              {siteConfig.timeline.heading}
            </h2>
            <p
              className="font-light leading-relaxed"
              style={{
                color: "rgba(255, 255, 255, 0.6)",
                fontSize: "clamp(0.95rem, 1.6vw, 1.15rem)",
              }}
            >
              {siteConfig.timeline.subtitleLine1}
              <br />
              {siteConfig.timeline.subtitleLine2}
            </p>
          </div>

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
                "linear-gradient(transparent 0%, black 12%, black 80%, transparent 90%)",
              maskImage:
                "linear-gradient(transparent 0%, black 12%, black 80%, transparent 90%)",
            }}
          >
            <Image
              src={siteConfig.timeline.mountainSrc}
              alt=""
              fill
              className="w-full h-full object-cover object-top"
              sizes="120vw"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: isDesktop ? "105vw" : "165vw",
              top: "116vh",
              height: "80vh",
              width: isDesktop ? "60vw" : "120vw",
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
                  "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)",
              }}
            >
              <Image
                src={siteConfig.timeline.ruinsMidSrc}
                alt=""
                fill
                className="object-cover object-bottom"
                style={{ filter: "brightness(0.7) contrast(1.15)" }}
                sizes="60vw"
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: isDesktop ? "160vw" : "305vw",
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
            <Image
              src={siteConfig.timeline.ruinsEndSrc}
              alt=""
              fill
              className="object-contain object-bottom"
              style={{ filter: "brightness(0.7) contrast(1.15)" }}
              sizes="140vw"
            />
          </div>

          {siteConfig.timeline.milestones.map((milestone, index) => {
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
                  opacity: 0.16,
                  WebkitMaskImage:
                    "radial-gradient(55% 55%, rgb(0, 0, 0) 26%, transparent 74%)",
                  maskImage:
                    "radial-gradient(55% 55%, rgb(0, 0, 0) 26%, transparent 74%)",
                }}
              >
                <Image
                  src={milestone.bgSrc}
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
                "linear-gradient(transparent 0%, rgb(1, 8, 20) 28%, rgb(1, 8, 20) 100%)",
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
              background: "rgba(91, 184, 255, 0.15)",
              zIndex: 25,
            }}
          >
            <div
              className="h-full w-full"
              style={{
                transformOrigin: "left center",
                transform: `scaleX(${beamScaleX})`,
                background:
                  "linear-gradient(90deg, transparent, rgb(26, 111, 212) 50%, rgb(255, 255, 255))",
                boxShadow:
                  "rgba(91, 184, 255, 0.6) 0px 0px 20px 5px, rgba(91, 184, 255, 0.2) 0px 0px 40px 10px",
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
                    aria-hidden="true"
                    className="absolute rounded-full transition-all duration-500"
                    style={{
                      left: `${leftVw}vw`,
                      top: "140vh",
                      width: "16px",
                      height: "16px",
                      transform: "translate(-50%, -50%)",
                      zIndex: 30,
                      background: reached ? "#FFF3A0" : "rgba(212,175,55,0.4)",
                      boxShadow: reached
                        ? "0 0 22px 6px rgba(212, 175, 55, 0.75)"
                        : "none",
                    }}
                  />
                  <div
                    className="absolute flex flex-col items-center text-center transition-opacity duration-500"
                    style={{
                      left: `${leftVw}vw`,
                      top: "140vh",
                      marginTop: "-55px",
                      width: "260px",
                      maxWidth: "320px",
                      transform: "translateX(-50%)",
                      zIndex: 35,
                      opacity: reached ? 1 : 0.45,
                    }}
                  >
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5BB8FF] mb-2">
                      {milestone.date}
                    </span>
                    <h3
                      className="text-2xl md:text-3xl font-extrabold mb-3 leading-tight"
                      style={{
                        background:
                          "linear-gradient(135deg, #D4AF37 0%, #FFF3A0 50%, #AA8825 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        filter:
                          "drop-shadow(0 0 20px rgba(212, 175, 55, 0.45))",
                      }}
                    >
                      {milestone.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white/75 font-light leading-relaxed">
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
                      ? "#FFFFFF"
                      : "rgba(91, 184, 255, 0.35)",
                    boxShadow: reached
                      ? "0 0 16px 4px rgba(91, 184, 255, 0.85)"
                      : "0 0 8px rgba(91, 184, 255, 0.25)",
                  }}
                />
                <div
                  className="absolute transition-opacity duration-500"
                  style={{
                    left: `${leftVw}vw`,
                    ...(isAbove
                      ? { bottom: "60vh", paddingBottom: "22px" }
                      : { top: "140vh", paddingTop: "22px" }),
                    width: "220px",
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
                        ? "rgba(91, 184, 255, 0.7)"
                        : "rgba(91, 184, 255, 0.2)",
                    }}
                  />
                  <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-[#5BB8FF] mb-1.5">
                    {milestone.date}
                  </span>
                  <h3 className="text-lg md:text-xl font-extrabold text-white mb-2 leading-snug">
                    {milestone.title}
                  </h3>
                  <p className="text-xs md:text-sm text-white/60 font-light leading-relaxed">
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
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#041a3a]/80 hover:bg-[#041a3a] backdrop-blur-md border border-white/20 text-white shadow-[0_0_20px_rgba(4,26,58,0.8)] transition-all group cursor-pointer pointer-events-auto text-xs sm:text-sm font-semibold"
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
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <polyline points="13 17 18 12 13 7" />
            <polyline points="6 17 11 12 6 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
