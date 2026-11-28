"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

export function Header() {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const sectionIds = siteConfig.nav.map((item) => item.id);

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);

      if (currentY <= 60) {
        setVisible(true);
      } else if (currentY < lastScrollY.current - 4) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 6 && !menuOpen) {
        setVisible(false);
      }

      lastScrollY.current = currentY;

      const probeY = currentY + window.innerHeight * 0.35;
      let matched = sectionIds[0] ?? "about";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + currentY;
        if (probeY >= top) {
          matched = id;
        }
      }
      setActiveId(matched);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id?: string,
  ) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      if (id) {
        setActiveId(id);
      }
      setMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        visible || menuOpen
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
      style={{
        paddingTop: "12px",
        paddingBottom: "12px",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative">
        <div
          className="flex items-center justify-between rounded-full px-4 sm:px-6 py-3 transition-all duration-500 relative z-50"
          style={{
            background: scrolled
              ? "rgba(1, 8, 20, 0.35)"
              : "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(28px) saturate(1.8) brightness(1.15)",
            WebkitBackdropFilter: "blur(28px) saturate(1.8) brightness(1.15)",
            border: scrolled
              ? "1px solid rgba(255, 255, 255, 0.1)"
              : "1px solid rgba(255, 255, 255, 0.07)",
            boxShadow: scrolled
              ? "rgba(0, 0, 0, 0.45) 0px 8px 40px, rgba(255, 255, 255, 0.08) 0px 1px 0px inset, rgba(255, 255, 255, 0.04) 0px 0px 0px 0.5px"
              : "rgba(0, 0, 0, 0.15) 0px 4px 24px, rgba(255, 255, 255, 0.06) 0px 1px 0px inset",
          }}
        >
          <Link
            href="/"
            className="flex items-center group relative z-50"
            onClick={() => setMenuOpen(false)}
          >
            <div className="relative w-[120px] sm:w-[145px] h-[39px] sm:h-[47px]">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.logoAlt}
                fill
                priority
                className="object-contain object-left"
                sizes="(max-width: 640px) 120px, 145px"
              />
            </div>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-2 relative"
          >
            {siteConfig.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className={`relative px-3 lg:px-4 py-1.5 lg:py-2 text-[13px] lg:text-sm xl:text-[15px] font-medium transition-colors duration-300 rounded-full tracking-wide ${
                    isActive ? "text-white" : "text-white/65 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <span className="absolute inset-0 bg-white/[0.09] border border-white/[0.14] rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),_0_4px_12px_rgba(0,0,0,0.2)]" />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 relative z-50">
            <a
              href={siteConfig.contactCta.href}
              onClick={(e) => handleNavClick(e, siteConfig.contactCta.href)}
              className="hidden md:flex items-center justify-center px-4 lg:px-5 py-1.5 lg:py-2 rounded-full text-[13px] lg:text-sm xl:text-[15px] font-medium text-white/70 hover:text-white transition-all duration-300"
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.10)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
              }}
            >
              {siteConfig.contactCta.label}
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white cursor-pointer"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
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
              ) : (
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="absolute top-full left-6 right-6 md:left-8 md:right-8 mt-2 p-4 rounded-3xl bg-[#010814]/40 backdrop-blur-2xl border border-white/10 shadow-2xl lg:hidden z-40">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {siteConfig.nav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors border ${
                      isActive
                        ? "text-white bg-[#1A6FD4]/20 border-[#5BB8FF]/20"
                        : "text-white/80 border-transparent hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="h-px w-full bg-white/10 my-2 md:hidden" />

              <a
                href={siteConfig.contactCta.href}
                onClick={(e) => handleNavClick(e, siteConfig.contactCta.href)}
                className="w-full md:hidden flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white/70 hover:text-white hover:bg-white/5 transition-colors text-center"
              >
                {siteConfig.contactCta.label}
              </a>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
