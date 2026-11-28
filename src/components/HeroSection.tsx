"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

const VOLUMETRIC_RAYS = [
  {
    left: "-7.88%",
    width: 148,
    from: "-16deg",
    to: "-8deg",
    duration: "12s",
    delay: "0s",
  },
  {
    left: "18.4%",
    width: 175,
    from: "-10deg",
    to: "-2deg",
    duration: "14s",
    delay: "-3s",
  },
  {
    left: "47.49%",
    width: 120,
    from: "-6deg",
    to: "4deg",
    duration: "11s",
    delay: "-5s",
  },
  {
    left: "50.26%",
    width: 221,
    from: "-2deg",
    to: "8deg",
    duration: "15s",
    delay: "-1.5s",
  },
  {
    left: "57.8%",
    width: 162,
    from: "2deg",
    to: "11deg",
    duration: "13s",
    delay: "-7s",
  },
  {
    left: "68.35%",
    width: 196,
    from: "4deg",
    to: "12deg",
    duration: "16s",
    delay: "-4s",
  },
  {
    left: "92.6%",
    width: 134,
    from: "6deg",
    to: "14deg",
    duration: "12.5s",
    delay: "-2s",
  },
];

const HERO_PARTICLES = [
  { left: "4%", size: 3, duration: "14s", delay: "-2s", driftX: "18px" },
  { left: "9%", size: 5, duration: "18s", delay: "-8s", driftX: "-16px" },
  { left: "15%", size: 2.5, duration: "13s", delay: "-5s", driftX: "12px" },
  { left: "21%", size: 6, duration: "20s", delay: "-11s", driftX: "22px" },
  { left: "27%", size: 3.5, duration: "15s", delay: "-3s", driftX: "-14px" },
  { left: "33%", size: 4.5, duration: "17s", delay: "-9s", driftX: "15px" },
  { left: "38%", size: 2.5, duration: "12s", delay: "-6s", driftX: "-10px" },
  { left: "44%", size: 7, duration: "22s", delay: "-14s", driftX: "19px" },
  { left: "49%", size: 3, duration: "15s", delay: "-1s", driftX: "-18px" },
  { left: "54%", size: 5, duration: "19s", delay: "-10s", driftX: "14px" },
  { left: "60%", size: 4, duration: "16s", delay: "-4s", driftX: "-12px" },
  { left: "65%", size: 2.5, duration: "13s", delay: "-7s", driftX: "16px" },
  { left: "71%", size: 6.5, duration: "21s", delay: "-13s", driftX: "-20px" },
  { left: "76%", size: 3.5, duration: "14.5s", delay: "-2.5s", driftX: "11px" },
  {
    left: "82%",
    size: 4.5,
    duration: "17.5s",
    delay: "-8.5s",
    driftX: "-15px",
  },
  { left: "88%", size: 3, duration: "15.5s", delay: "-5.5s", driftX: "17px" },
  { left: "93%", size: 5.5, duration: "19.5s", delay: "-12s", driftX: "-13px" },
  { left: "97%", size: 3, duration: "13.5s", delay: "-3.5s", driftX: "10px" },
];

export function HeroSection() {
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

    interface Speck {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
      phase: number;
    }

    let specks: Speck[] = [];
    let rafId = 0;

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      specks = Array.from({ length: 65 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.5,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(Math.random() * 0.25 + 0.08),
        alpha: Math.random() * 0.45 + 0.1,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const render = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const s of specks) {
        if (!reducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -10) {
            s.y = h + 10;
            s.x = Math.random() * w;
          }
          if (s.x < -10) s.x = w + 10;
          if (s.x > w + 10) s.x = -10;
        }
        const twinkle =
          s.alpha * (0.65 + 0.35 * Math.sin(time * 0.0015 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 224, 255, ${twinkle.toFixed(3)})`;
        ctx.fill();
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
  const frontScale = 1 + scrollProgress * 0.45;
  const frontShiftY = scrollProgress * 65;
  const contentOpacity = Math.max(0, 1 - scrollProgress * 2.2);

  const handleLearnMore = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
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
          <Image
            src={siteConfig.hero.bgImage}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />

          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#010814]/10 via-[#0A3878]/10 to-[#010814]/80 z-10 mix-blend-multiply" />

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
                        "linear-gradient(rgba(91, 184, 255, 0.15) 0%, rgba(91, 184, 255, 0.02) 60%, transparent 100%)",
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
              {HERO_PARTICLES.map((particle) => (
                <div
                  key={`${particle.left}-${particle.delay}`}
                  className="hero-particle absolute bottom-[-20px] rounded-full bg-white/40"
                  style={
                    {
                      left: particle.left,
                      width: `${particle.size}px`,
                      height: `${particle.size}px`,
                      "--p-duration": particle.duration,
                      "--p-delay": particle.delay,
                      "--drift-x": particle.driftX,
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
            "radial-gradient(ellipse 60% 60% at 50% 44%, rgba(1,8,20,0.1) 0%, rgba(1,8,20,0.65) 100%), linear-gradient(to bottom, rgba(1,8,20,0.35) 0%, rgba(4,26,58,0.3) 50%, rgba(1,8,20,0.88) 100%)",
        }}
      />

      <div
        className="absolute inset-0 z-[5] flex flex-col items-center justify-start pt-[19vh] pb-0 md:pt-[clamp(90px,18vh,200px)]"
        style={{
          opacity: contentOpacity,
          transform: `translate3d(0, ${-scrollProgress * 30}px, 0)`,
        }}
      >
        <h1
          style={{
            fontFamily: "'TT Hoves Pro Expanded', 'TT Hoves Pro', sans-serif",
            fontWeight: 800,
            textAlign: "center",
            lineHeight: 1.07,
            letterSpacing: "-0.025em",
            textTransform: "uppercase",
            margin: 0,
            padding: "0 20px",
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "clamp(1.9rem, 7.5vw, 3.75rem)",
              color: "#ffffff",
            }}
          >
            {siteConfig.hero.line1}
          </span>
          <span
            style={{
              display: "block",
              fontSize: "clamp(1.9rem, 7.5vw, 3.75rem)",
              background:
                "linear-gradient(100deg, rgb(91, 184, 255) 0%, rgb(214, 240, 255) 50%, rgb(91, 184, 255) 100%)",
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
              fontSize: "clamp(1.9rem, 7.5vw, 3.75rem)",
              color: "rgba(255, 255, 255, 0.88)",
            }}
          >
            {siteConfig.hero.line3}
          </span>
        </h1>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 50,
          pointerEvents: "none",
          overflow: "hidden",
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
              src={siteConfig.hero.frontImage}
              alt=""
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "-20px",
          height: "clamp(250px, 45vh, 500px)",
          zIndex: 51,
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(1, 8, 20, 0.1) 15%, rgba(1, 8, 20, 0.7) 50%, rgba(1, 8, 20, 0.95) 80%, #010814 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingBottom: "clamp(28px, 5.5vh, 60px)",
          opacity: contentOpacity,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "300px",
            pointerEvents: "none",
            zIndex: -1,
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(1,8,20,0.45) 40%, rgba(1,8,20,0.78) 100%)",
          }}
        />

        <p
          style={{
            fontFamily: "'TT Hoves Pro', sans-serif",
            fontSize: "clamp(0.88rem, 1.5vw, 1.1rem)",
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.62)",
            textAlign: "center",
            maxWidth: "440px",
            lineHeight: 1.8,
            letterSpacing: "0.01em",
            marginBottom: "16px",
            padding: "0 24px",
          }}
        >
          {siteConfig.hero.subtitle}
        </p>

        <div className="flex items-center justify-center w-full px-6 md:px-0 mb-6 relative z-30">
          <a
            href={siteConfig.hero.ctaHref}
            onClick={handleLearnMore}
            className="btn-primary w-full max-w-[260px] sm:w-[245px] h-[50px] px-5 flex items-center justify-center text-[14px] sm:text-[15px] font-semibold whitespace-nowrap gap-2 shrink-0 cursor-pointer"
          >
            <span>{siteConfig.hero.ctaLabel}</span>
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
          <span
            style={{
              fontSize: "0.6rem",
              letterSpacing: "0.24em",
              color: "rgba(255, 255, 255, 0.2)",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            {siteConfig.hero.scrollLabel}
          </span>
          <div
            className="flex justify-center"
            style={{
              width: "22px",
              height: "36px",
              border: "1.5px solid rgba(91, 184, 255, 0.22)",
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
                background: "#5BB8FF",
                flexShrink: 0,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
