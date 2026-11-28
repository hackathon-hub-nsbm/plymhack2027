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
    let mode: "appear" | "disappear" = "appear";
    let isHovered = false;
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
            size: Math.random() * maxSize,
            minSize: 0.4,
            maxSize,
            sizeStep: Math.random() * 0.35 + 0.1,
            delay: reducedMotion ? 0 : distance * 0.5,
            counter: 0,
            counterStep: Math.random() * 4 + (width + height) * 0.01,
            isIdle: false,
            isReverse: Math.random() > 0.5,
            isShimmer: true,
          });
        }
      }
    };

    const drawPixel = (p: Pixel) => {
      const offset = Math.floor(2 - p.size * 0.5);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x + offset, p.y + offset, p.size, p.size);
    };

    const step = (now: number) => {
      rafId = window.requestAnimationFrame(step);
      const elapsed = now - lastTime;
      if (elapsed < frameInterval) return;
      lastTime = now - (elapsed % frameInterval);

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      for (const p of pixels) {
        if (isHovered || mode === "appear") {
          const speedFactor = isHovered ? resolvedSpeed * 3 : resolvedSpeed;
          if (p.size >= p.maxSize) {
            p.isReverse = true;
          } else if (p.size <= p.minSize) {
            p.isReverse = false;
          }
          p.size += p.isReverse ? -speedFactor * 6 : speedFactor * 6;
          p.size = Math.max(p.minSize, Math.min(p.maxSize, p.size));
        }
        drawPixel(p);
      }
    };

    const handleEnter = () => {
      isHovered = true;
      mode = "appear";
    };

    const handleLeave = () => {
      isHovered = false;
    };

    buildPixels();

    const observer = new ResizeObserver(() => {
      buildPixels();
    });
    observer.observe(parent);

    parent.addEventListener("mouseenter", handleEnter);
    parent.addEventListener("mouseleave", handleLeave);

    if (reducedMotion) {
      for (const p of pixels) {
        drawPixel(p);
      }
    } else {
      rafId = window.requestAnimationFrame(step);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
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
