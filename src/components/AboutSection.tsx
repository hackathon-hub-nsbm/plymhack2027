"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { PixelCanvas } from "./PixelCanvas";

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number>(
    siteConfig.about.video.durationSeconds,
  );
  const [buffered, setBuffered] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      setParallaxOffset((clamped - 0.5) * 44);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const postToVimeo = useCallback((method: string, value?: unknown) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    const payload = value === undefined ? { method } : { method, value };
    win.postMessage(JSON.stringify(payload), "*");
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (typeof event.origin !== "string" || !event.origin.includes("vimeo")) {
        return;
      }
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (!data) return;
        if (data.event === "ready") {
          postToVimeo("addEventListener", "play");
          postToVimeo("addEventListener", "pause");
          postToVimeo("addEventListener", "timeupdate");
          postToVimeo("addEventListener", "progress");
          postToVimeo("getDuration");
        } else if (data.event === "play") {
          setIsPlaying(true);
        } else if (data.event === "pause") {
          setIsPlaying(false);
        } else if (data.event === "timeupdate" && data.data) {
          setCurrentTime(data.data.seconds ?? 0);
          if (data.data.duration) setDuration(data.data.duration);
        } else if (data.event === "progress" && data.data) {
          setBuffered((data.data.percent ?? 0) * 100);
        } else if (
          data.method === "getDuration" &&
          typeof data.value === "number"
        ) {
          setDuration(data.value);
        }
      } catch {
        return;
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [postToVimeo]);

  const togglePlay = () => {
    if (isPlaying) {
      postToVimeo("pause");
      setIsPlaying(false);
    } else {
      postToVimeo("play");
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    postToVimeo("setVolume", nextMuted ? 0 : 1);
    setIsMuted(nextMuted);
  };

  const handleSeek = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    );
    const nextSec = ratio * duration;
    setCurrentTime(nextSec);
    postToVimeo("setCurrentTime", nextSec);
  };

  const toggleFullscreen = () => {
    const container = playerContainerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      container.requestFullscreen?.().catch(() => {});
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#010814] pt-12 md:pt-28 pb-0 overflow-hidden z-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(26, 111, 212, 0.15) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[800px] h-[800px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(91, 184, 255, 0.1) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-6 flex flex-col space-y-8 lg:pt-4">
            <h2 className="whitespace-nowrap text-[clamp(1.1rem,4.8vw,2.5rem)] md:text-5xl lg:text-6xl font-extrabold title-gradient tracking-tight leading-[1.05] text-center md:text-left">
              <span className="uppercase">
                {siteConfig.about.headingPrefix}
              </span>{" "}
              {siteConfig.about.headingBrand}
            </h2>

            <div
              lang="en"
              className="space-y-6 text-[1.05rem] md:text-[1.15rem] text-white/55 font-light leading-relaxed relative z-30 text-justify hyphens-auto"
              style={{ textAlignLast: "left" }}
            >
              {siteConfig.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start pt-1">
              <a
                href={siteConfig.about.bookletHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group inline-flex items-center justify-center gap-2 w-full max-w-sm sm:max-w-xs !px-6 !py-3.5 sm:!py-4 text-sm sm:text-base text-center whitespace-nowrap"
              >
                <span>{siteConfig.about.bookletLabel}</span>
                <span
                  className="dl-icon"
                  style={{ width: "17px", height: "17px" }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="dl-icon__svg"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      className="dl-icon__tray"
                      d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                    />
                    <g className="dl-icon__arrow">
                      <path d="M12 4v11" />
                      <path d="M7.5 11.5L12 16l4.5-4.5" />
                    </g>
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative z-30 pt-6 lg:pt-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-[60] -top-5 -left-4 sm:-top-6 sm:-left-6 lg:-top-14 lg:-left-20 w-[115px] sm:w-[155px] lg:w-[205px] xl:w-[235px]"
              style={{
                transform: `translate3d(0, ${-parallaxOffset * 0.2}px, 0) rotate(12deg)`,
              }}
            >
              <Image
                src={siteConfig.about.floatingArtifacts.topLeft}
                alt=""
                width={320}
                height={320}
                className="w-full h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-[60] -top-5 -right-3 sm:-top-6 sm:-right-5 lg:-top-12 lg:-right-12 xl:-right-16 w-[110px] sm:w-[150px] lg:w-[180px] xl:w-[215px] opacity-90"
              style={{
                transform: `translate3d(0, ${parallaxOffset * 0.2}px, 0) rotate(-14deg)`,
              }}
            >
              <Image
                src={siteConfig.about.floatingArtifacts.topRight}
                alt=""
                width={300}
                height={300}
                className="w-full h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-[60] -bottom-16 sm:-bottom-18 lg:-bottom-20 left-1/2 -translate-x-1/2 w-[165px] sm:w-[205px] lg:w-[225px] xl:w-[260px] opacity-95"
              style={{
                transform: `translate3d(0, ${-parallaxOffset * 0.14}px, 0)`,
              }}
            >
              <Image
                src={siteConfig.about.floatingArtifacts.bottomCenter}
                alt=""
                width={340}
                height={220}
                className="w-full h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-5 relative z-30">
              {siteConfig.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`${
                    stat.featured
                      ? "col-span-2 min-h-[235px] pt-6 pb-16"
                      : "col-span-1 min-h-[200px] p-6"
                  } relative overflow-hidden rounded-3xl bg-[#041A3A]/20 backdrop-blur-[40px] border border-white/5 shadow-sm transition-all duration-500 hover:bg-[#041A3A]/35 hover:border-white/10 group flex flex-col items-center justify-center text-center px-6`}
                >
                  <PixelCanvas
                    colors="#1A6FD4,#5BB8FF,#0A3878"
                    gap={10}
                    speed={20}
                    opacity={0.15}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-3xl border border-white/0 lg:border-none pointer-events-none"
                    style={{
                      boxShadow: "inset 0 0 20px rgba(91, 184, 255, 0.1)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span
                      className="whitespace-nowrap text-[clamp(1.65rem,4.8vw,2.5rem)] md:text-5xl font-extrabold mb-2 tracking-tight"
                      style={
                        stat.featured
                          ? {
                              fontFamily:
                                "'TT Hoves Pro Expanded', 'TT Hoves Pro', sans-serif",
                              background:
                                "linear-gradient(135deg, #5BB8FF 0%, #ffffff 60%)",
                              WebkitBackgroundClip: "text",
                              backgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              filter:
                                "drop-shadow(0 0 18px rgba(91, 184, 255, 0.35))",
                            }
                          : {
                              fontFamily:
                                "'TT Hoves Pro Expanded', 'TT Hoves Pro', sans-serif",
                              color: "#ffffff",
                            }
                      }
                    >
                      {stat.value}
                    </span>
                    <span className="text-sm md:text-base font-medium text-white/85 mb-1.5">
                      {stat.label}
                    </span>
                    <span className="text-[10px] md:text-[11px] font-medium tracking-[0.14em] uppercase text-white/35 max-w-[190px] leading-relaxed">
                      {stat.sublabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full mt-20 md:mt-24 relative z-50">
          <p className="text-xs font-bold tracking-[0.2em] text-white/40 mb-6 text-center">
            {siteConfig.about.video.caption}
          </p>

          <div className="relative w-full rounded-[2rem] p-[1px] group">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[2rem] opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(91,184,255,0) 0%, rgba(91,184,255,0.7) 50%, rgba(91,184,255,0) 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmerBorder 3s linear infinite",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[2rem] bg-[#5BB8FF] opacity-[0.06] blur-2xl pointer-events-none group-hover:opacity-[0.12] transition-opacity duration-700"
            />

            <div className="relative rounded-[2rem] bg-[#010814]/90 p-3 md:p-5 border border-white/5">
              <div
                ref={playerContainerRef}
                className="group/player relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-black border border-white/10 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]"
              >
                <iframe
                  ref={iframeRef}
                  src={`https://player.vimeo.com/video/${siteConfig.about.video.vimeoId}?title=0&byline=0&portrait=0&muted=1&controls=0&dnt=1&loop=1&api=1&app_id=122963`}
                  title={siteConfig.about.video.caption}
                  allow="autoplay; fullscreen; picture-in-picture"
                  className="absolute inset-0 w-full h-full border-0"
                />

                <button
                  type="button"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  onClick={togglePlay}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-transparent cursor-pointer"
                >
                  {!isPlaying ? (
                    <span className="flex items-center justify-center size-[72px] rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white shadow-2xl transition-transform duration-300 group-hover/player:scale-110">
                      <svg
                        aria-hidden="true"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="ml-1"
                      >
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    </span>
                  ) : null}
                </button>

                <div className="absolute inset-x-0 bottom-0 z-30 px-3 pb-3 pt-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover/player:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                  <button
                    type="button"
                    aria-label="Seek video timeline"
                    onClick={handleSeek}
                    className="relative w-full h-1.5 rounded-full bg-white/20 mb-3 cursor-pointer overflow-hidden block"
                  >
                    <span
                      className="absolute inset-y-0 left-0 bg-white/25 rounded-full"
                      style={{ width: `${buffered}%` }}
                    />
                    <span
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#1A6FD4] to-[#5BB8FF] rounded-full"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </button>

                  <div className="flex items-center justify-between text-xs text-white/80">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="hover:text-white transition-colors cursor-pointer font-medium"
                      >
                        {isPlaying ? "Pause" : "Play"}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="hover:text-white transition-colors cursor-pointer font-medium"
                      >
                        {isMuted ? "Unmute" : "Mute"}
                      </button>
                      <span className="text-white/60 tabular-nums">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className="hover:text-white transition-colors cursor-pointer font-medium"
                    >
                      Fullscreen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
