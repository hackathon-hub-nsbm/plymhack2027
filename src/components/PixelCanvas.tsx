"use client";

import { useEffect, useRef } from "react";

interface PixelCanvasProps {
  colors: string;
  gap?: number;
  speed?: number;
  opacity?: number;
  className?: string;
}

interface Pixel {
  x: number;
  y: number;
  color: string;
  size: number;
  minSize: number;
  maxSize: number;
  sizeStep: number;
  delay: number;
  counter: number;
  counterStep: number;
  isIdle: boolean;
  isReverse: boolean;
  isShimmer: boolean;
}

export function PixelCanvas({
  colors,
  gap = 10,
  speed = 20,
  opacity = 0.15,
  className = "",
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const colorList = colors
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);
    const resolvedSpeed = reducedMotion ? 0 : Math.min(speed, 100) * 0.001;
    const resolvedGap = Math.max(4, Math.min(gap, 50));

    let pixels: Pixel[] = [];
    let rafId = 0;
    let animationMode: "idle" | "appear" | "disappear" = "idle";
    let lastTime = performance.now();
    const frameInterval = 1000 / 60;

    const buildPixels = () => {
      const rect = parent.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      pixels = [];
      for (let x = 0; x < width; x += resolvedGap) {
        for (let y = 0; y < height; y += resolvedGap) {
          const dx = x - width / 2;
          const dy = y - height / 2;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const color =
            colorList[Math.floor(Math.random() * colorList.length)] ??
            "#5BB8FF";
          const maxSize = Math.random() * 1.5 + 0.6;
          pixels.push({
            x,
            y,
            color,
            size: 0,
            minSize: 0.5,
            maxSize,
            sizeStep: Math.random() * 0.4 + 0.15,
            delay: reducedMotion ? 0 : distance * 0.45,
            counter: 0,
            counterStep: Math.random() * 4 + (width + height) * 0.01,
            isIdle: true,
            isReverse: false,
            isShimmer: false,
          });
        }
      }
      ctx.clearRect(0, 0, width, height);
    };

    const drawPixel = (p: Pixel) => {
      if (p.size <= 0) return;
      const offset = Math.floor(2 - p.size * 0.5);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x + offset, p.y + offset, p.size, p.size);
    };

    const step = (now: number) => {
      const elapsed = now - lastTime;
      if (elapsed < frameInterval) {
        rafId = window.requestAnimationFrame(step);
        return;
      }
      lastTime = now - (elapsed % frameInterval);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let allIdle = true;

      for (const p of pixels) {
        if (animationMode === "appear") {
          p.isIdle = false;
          if (p.counter <= p.delay) {
            p.counter += p.counterStep;
          } else if (p.size >= p.maxSize) {
            p.isShimmer = true;
          }

          if (p.isShimmer) {
            if (p.size >= p.maxSize) {
              p.isReverse = true;
            } else if (p.size <= p.minSize) {
              p.isReverse = false;
            }
            p.size += p.isReverse ? -resolvedSpeed * 4 : resolvedSpeed * 4;
          } else if (p.counter > p.delay) {
            p.size += p.sizeStep;
          }
          drawPixel(p);
          allIdle = false;
        } else if (animationMode === "disappear") {
          p.isShimmer = false;
          p.counter = 0;
          if (p.size <= 0) {
            p.size = 0;
            p.isIdle = true;
          } else {
            p.size = Math.max(0, p.size - 0.15);
            allIdle = false;
          }
          drawPixel(p);
        }
      }

      if (allIdle) {
        animationMode = "idle";
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    const startAnimation = (mode: "appear" | "disappear") => {
      if (reducedMotion) return;
      animationMode = mode;
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(step);
      }
    };

    const handleEnter = () => startAnimation("appear");
    const handleLeave = () => startAnimation("disappear");

    buildPixels();

    const observer = new ResizeObserver(() => {
      buildPixels();
    });
    observer.observe(parent);

    parent.addEventListener("mouseenter", handleEnter);
    parent.addEventListener("mouseleave", handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      parent.removeEventListener("mouseenter", handleEnter);
      parent.removeEventListener("mouseleave", handleLeave);
    };
  }, [colors, gap, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    />
  );
}
