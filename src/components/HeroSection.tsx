"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { useSiteMedia } from "./SiteMediaProvider";
import { useTeamSession } from "./TeamSessionProvider";

const VOLUMETRIC_RAYS = [
  {
    left: "-6%",
    width: 140,
    from: "-18deg",
    to: "-10deg",
    duration: "12s",
    delay: "0s",
  },
  {
    left: "20%",
    width: 170,
    from: "-12deg",
    to: "-4deg",
    duration: "14s",
    delay: "-3s",
  },
  {
    left: "46%",
    width: 125,
    from: "-6deg",
    to: "3deg",
    duration: "11s",
    delay: "-5s",
  },
  {
    left: "54%",
    width: 215,
    from: "-2deg",
    to: "8deg",
    duration: "15s",
    delay: "-1.5s",
  },
  {
    left: "72%",
    width: 175,
    from: "4deg",
    to: "12deg",
    duration: "13s",
    delay: "-6s",
  },
  {
    left: "92%",
    width: 130,
    from: "6deg",
    to: "14deg",
    duration: "12.5s",
    delay: "-2s",
  },
];

const HERO_FLECKS = [
  { left: "6%", size: 4, duration: "15s", delay: "-2s", driftX: "20px" },
  { left: "14%", size: 5, duration: "19s", delay: "-8s", driftX: "-16px" },
  { left: "23%", size: 3, duration: "13s", delay: "-5s", driftX: "14px" },
  { left: "34%", size: 6, duration: "21s", delay: "-11s", driftX: "22px" },
  { left: "44%", size: 3.5, duration: "16s", delay: "-3s", driftX: "-15px" },
  { left: "55%", size: 5, duration: "18s", delay: "-9s", driftX: "18px" },
  { left: "66%", size: 3, duration: "14s", delay: "-6s", driftX: "-12px" },
  { left: "77%", size: 6, duration: "20s", delay: "-13s", driftX: "19px" },
  { left: "86%", size: 4, duration: "16s", delay: "-4s", driftX: "-18px" },
  { left: "94%", size: 5, duration: "17s", delay: "-10s", driftX: "14px" },
];

export function HeroSection() {
  const { assets } = useSiteMedia();
  const { status } = useTeamSession();
  const bgUrl = assets[siteConfig.hero.bgAssetKey];
  const frontUrl = assets[siteConfig.hero.frontAssetKey];

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const vh = window.innerHeight || 900;
      const p = Math.min(1, Math.max(0, window.scrollY / vh));
      setScrollProgress(p);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    interface RainDrop {
      x: number;
      y: number;
      len: number;
      speed: number;
      alpha: number;
    }

    let drops: RainDrop[] = [];
    let rafId = 0;

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      drops = Array.from({ length: 85 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        len: Math.random() * 28 + 16,
        speed: Math.random() * 5 + 4,
        alpha: Math.random() * 0.22 + 0.06,
      }));
    };

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.lineWidth = 1;
      for (const drop of drops) {
        if (!reducedMotion) {
          drop.y += drop.speed;
          drop.x -= drop.speed * 0.22;
          if (drop.y > h + 30) {
            drop.y = -30;
            drop.x = Math.random() * (w + 160);
          }
          if (drop.x < -30) {
            drop.x = w + 30;
          }
        }
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.len * 0.22, drop.y + drop.len);
        ctx.strokeStyle = `rgba(143, 227, 82, ${drop.alpha.toFixed(3)})`;
        ctx.stroke();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const bgScale = 1 + scrollProgress * 0.14;
  const bgShiftY = scrollProgress * 45;
  const frontScale = 1 + scrollProgress * 0.42;
  const frontShiftY = scrollProgress * 60;
  const contentOpacity = Math.max(0, 1 - scrollProgress * 2.2);

  const handleLearnMore = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const targetId = siteConfig.hero.ctaHref.replace(/^#/, "");
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={sectionRef}
      className="relative z-[1] w-full min-h-screen overflow-hidden bg-brand-black riddler-pinstripe"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] riddler-halftone opacity-70"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center overflow-hidden"
      >
        <div
          className="w-[520px] h-[520px] md:w-[760px] md:h-[760px] rounded-full blur-[130px] opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(34, 154, 72, 0.45) 0%, rgba(143, 227, 82, 0.12) 45%, transparent 72%)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 3,
          transformOrigin: "center center",
          overflow: "hidden",
          transform: `translate3d(0, ${bgShiftY}px, 0) scale(${bgScale})`,
          willChange: "transform",
        }}
      >
        <div
          className="absolute inset-y-0 left-1/2 w-[140vw] md:w-full"
          style={{
            transformOrigin: "center center",
            transform: "translateX(-50%)",
          }}
        >
          {bgUrl ? (
            <Image
              src={bgUrl}
              alt=""
              fill
              priority
              className="object-cover object-center translate-y-[8%] scale-[1.09]"
              sizes="100vw"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
            >
              <span
                className="font-display font-black leading-none text-brand-emerald/[0.07]"
                style={{ fontSize: "clamp(24rem, 58vw, 48rem)" }}
              >
                ?
              </span>
            </div>
          )}

          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#060a07]/30 via-[#0d1910]/25 to-[#060a07]/90 z-10 mix-blend-multiply" />

            <div
              className="absolute inset-0 z-20 overflow-hidden mix-blend-screen"
              style={{ perspective: "1000px" }}
            >
              {VOLUMETRIC_RAYS.map((ray) => (
                <div
                  key={ray.left}
                  className="hero-ray absolute top-[-20%] origin-top"
                  style={
                    {
                      left: ray.left,
                      width: `${ray.width}px`,
                      height: "150vh",
                      background:
                        "linear-gradient(rgba(143, 227, 82, 0.14) 0%, rgba(34, 154, 72, 0.03) 60%, transparent 100%)",
                      "--ray-from": ray.from,
                      "--ray-to": ray.to,
                      "--ray-duration": ray.duration,
                      "--ray-delay": ray.delay,
                    } as CSSProperties
                  }
                />
              ))}
            </div>

            <div className="absolute inset-0 z-30 overflow-hidden">
              {HERO_FLECKS.map((fleck) => (
                <div
                  key={`${fleck.left}-${fleck.delay}`}
                  className="hero-particle absolute bottom-[-20px] rotate-45 bg-brand-paper/35"
                  style={
                    {
                      left: fleck.left,
                      width: `${fleck.size}px`,
                      height: `${fleck.size}px`,
                      "--p-duration": fleck.duration,
                      "--p-delay": fleck.delay,
                      "--drift-x": fleck.driftX,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 4,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 62% 58% at 50% 48%, rgba(6,10,7,0.08) 0%, rgba(6,10,7,0.78) 100%), linear-gradient(to bottom, rgba(6,10,7,0.52) 0%, rgba(13,25,16,0.18) 46%, rgba(6,10,7,0.92) 100%)",
        }}
      />

      {frontUrl ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 50,
            pointerEvents: "none",
            overflow: "hidden",
            opacity: 0.85,
          }}
        >
          <div
            className="absolute inset-y-0 left-1/2 w-[140vw] md:w-full"
            style={{
              transformOrigin: "center center",
              transform: "translateX(-50%)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                transformOrigin: "center center",
                transform: `translate3d(0, ${frontShiftY}px, 0) scale(${frontScale})`,
                willChange: "transform",
              }}
            >
              <Image
                src={frontUrl}
                alt=""
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
              />
            </div>
          </div>
        </div>
      ) : null}

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "-20px",
          height: "clamp(220px, 40vh, 420px)",
          zIndex: 51,
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(6, 10, 7, 0.25) 20%, rgba(6, 10, 7, 0.78) 60%, #060a07 100%)",
          pointerEvents: "none",
        }}
      />

      <div className="relative z-[60] flex min-h-screen w-full flex-col items-center justify-between pt-28 sm:pt-[clamp(104px,12.5vh,140px)] pb-[clamp(16px,3.2vh,40px)]">
        <div
          className="flex flex-col items-center"
          style={{
            opacity: contentOpacity,
            transform: `translate3d(0, ${-scrollProgress * 24}px, 0)`,
          }}
        >
          <h1
            className="font-display font-black text-center uppercase m-0 px-5"
            style={{
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "clamp(1.7rem, min(5.8vw, 7vh), 3.45rem)",
                color: "#eef2e8",
              }}
            >
              {siteConfig.hero.line1}
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(1.7rem, min(5.8vw, 7vh), 3.45rem)",
                background:
                  "linear-gradient(100deg, #229a48 0%, #8fe352 50%, #229a48 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {siteConfig.hero.line2}
            </span>
            <span
              style={{
                display: "block",
                fontSize: "clamp(1.7rem, min(5.8vw, 7vh), 3.45rem)",
                color: "rgba(238, 242, 232, 0.9)",
              }}
            >
              {siteConfig.hero.line3}
            </span>
          </h1>
        </div>

        <div
          className="my-3 sm:my-4 flex w-full max-w-4xl flex-col items-center gap-2.5 sm:gap-3.5 px-5"
          style={{
            opacity: contentOpacity,
            transform: `translate3d(0, ${-scrollProgress * 16}px, 0)`,
          }}
        >
          <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.28em] uppercase text-brand-paper/45 text-center">
            {siteConfig.hero.organizersLabel}
          </span>
          <div className="flex w-full items-center justify-center gap-4 sm:gap-8 md:gap-12">
            <a
              href="https://www.plymouth.ac.uk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="University of Plymouth"
              className="opacity-95 hover:opacity-100 transition-all duration-300 hover:scale-[1.02] drop-shadow-[0_4px_24px_rgba(6,10,7,0.85)]"
            >
              <Image
                src={siteConfig.logos.plymouthDark}
                alt="University of Plymouth"
                width={866}
                height={179}
                priority
                className="h-[34px] sm:h-[48px] md:h-[54px] lg:h-[60px] xl:h-[74px] w-auto select-none"
              />
            </a>
            <span
              aria-hidden="true"
              className="w-px h-9 sm:h-12 md:h-14 xl:h-16 shrink-0 bg-gradient-to-b from-transparent via-brand-acid/45 to-transparent"
            />
            <a
              href="https://www.nsbm.ac.lk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NSBM Green University Town"
              className="opacity-95 hover:opacity-100 transition-all duration-300 hover:scale-[1.02] drop-shadow-[0_4px_24px_rgba(6,10,7,0.85)]"
            >
              <Image
                src={siteConfig.logos.nsbmDark}
                alt="NSBM Green University Town"
                width={448}
                height={202}
                priority
                className="h-[46px] sm:h-[64px] md:h-[72px] lg:h-[80px] xl:h-[96px] w-auto -translate-y-0.5 sm:-translate-y-1 select-none"
              />
            </a>
          </div>
        </div>

        <div
          className="flex w-full flex-col items-center"
          style={{
            opacity: contentOpacity,
          }}
        >
          <p
            className="text-center max-w-[480px] leading-relaxed px-6 mb-4"
            style={{
              fontSize: "clamp(0.9rem, 1.4vw, 1.06rem)",
              fontWeight: 400,
              color: "rgba(238, 242, 232, 0.68)",
            }}
          >
            {siteConfig.hero.subtitle}
          </p>

          <div className="flex items-center justify-center w-full px-6 md:px-0 mb-4 relative z-30">
            <a
              href={siteConfig.hero.ctaHref}
              onClick={handleLearnMore}
              className="btn-primary w-full max-w-[270px] sm:w-[255px] h-[50px] px-5 flex items-center justify-center text-[14px] sm:text-[15px] font-bold whitespace-nowrap gap-2 shrink-0 cursor-pointer"
            >
              <span>
                {status === "authenticated"
                  ? siteConfig.hero.portalCtaLabel
                  : siteConfig.hero.ctaLabel}
              </span>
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

          <div
            className="flex flex-col items-center"
            style={{ gap: "7px", marginTop: "4px" }}
          >
            <span className="font-mono text-[10px] tracking-[0.24em] text-brand-paper/30 uppercase font-medium">
              {siteConfig.hero.scrollLabel}
            </span>
            <div
              className="flex justify-center"
              style={{
                width: "22px",
                height: "36px",
                border: "1.5px solid rgba(143, 227, 82, 0.3)",
                borderRadius: "11px",
                paddingTop: "5px",
              }}
            >
              <div
                className="scroll-dot"
                style={{
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "#8fe352",
                  flexShrink: 0,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
