"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LatticeMark } from "./LatticeMark";
import { useSiteConfig } from "./SiteConfigProvider";
import { useTeamSession } from "./TeamSessionProvider";

export function Header() {
  const siteConfig = useSiteConfig();
  const { status } = useTeamSession();
  const isLoggedIn = status === "authenticated";
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const sectionIds = [
      ...siteConfig.nav.map((item) => item.id),
      siteConfig.registerCta.id,
    ];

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
      const sections: { id: string; top: number }[] = [];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        sections.push({
          id,
          top: el.getBoundingClientRect().top + currentY,
        });
      }
      sections.sort((a, b) => a.top - b.top);

      let matched = "";
      for (const section of sections) {
        if (probeY >= section.top) {
          matched = section.id;
        }
      }
      setActiveId(matched);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen, siteConfig.nav, siteConfig.registerCta.id]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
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

  const isRegisterActive = activeId === siteConfig.registerCta.id;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[var(--z-header)] py-3 transition-all duration-500 ${
        visible || menuOpen
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative">
        <div
          className={`flex items-center justify-between rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 transition-all duration-500 relative z-50 ${
            scrolled ? "header-pill--scrolled" : "header-pill"
          }`}
        >
          <Link
            href={siteConfig.basePath}
            aria-label={siteConfig.logoAlt}
            className="flex items-center group relative z-50 pl-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-acid"
            onClick={() => setMenuOpen(false)}
          >
            <LatticeMark className="h-8 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105" />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1.5 relative"
          >
            {siteConfig.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className={`relative px-3.5 lg:px-4 py-1.5 lg:py-2 text-[13px] lg:text-sm font-medium transition-all duration-200 rounded-full tracking-wide active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid ${
                    isActive
                      ? "text-brand-paper"
                      : "text-brand-paper/65 hover:text-brand-paper"
                  }`}
                >
                  {isActive ? (
                    <span className="absolute inset-0 bg-brand-emerald/20 border border-brand-acid/35 rounded-full shadow-[inset_0_1px_1px_rgba(137,217,87,0.18),0_4px_12px_rgba(3,8,5,0.45)]" />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 relative z-50">
            <a
              href={siteConfig.registerCta.href}
              onClick={(e) =>
                handleNavClick(
                  e,
                  siteConfig.registerCta.href,
                  siteConfig.registerCta.id,
                )
              }
              className={
                isLoggedIn
                  ? `inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 lg:px-5 py-1.5 lg:py-2 rounded-full text-xs sm:text-[13px] lg:text-sm font-semibold text-brand-paper bg-brand-emerald/25 hover:bg-brand-emerald/35 border border-brand-acid/55 shadow-[0_0_18px_rgba(34,154,72,0.3)] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid whitespace-nowrap ${
                      isRegisterActive ? "ring-1 ring-brand-acid/70" : ""
                    }`
                  : `btn-register px-4 sm:px-5 lg:px-6 py-1.5 lg:py-2 text-xs sm:text-[13px] lg:text-sm whitespace-nowrap ${
                      isRegisterActive
                        ? "ring-2 ring-brand-acid/50 ring-offset-2 ring-offset-brand-black"
                        : ""
                    }`
              }
            >
              {isLoggedIn ? (
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-brand-acid shadow-[0_0_10px_rgba(137,217,87,0.95)] shrink-0"
                />
              ) : null}
              <span>
                {isLoggedIn
                  ? siteConfig.registerCta.portalLabel
                  : siteConfig.registerCta.label}
              </span>
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-moss/60 hover:bg-brand-moss border border-brand-acid/20 text-brand-paper transition-all duration-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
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
          <div className="site-header-drawer absolute top-full left-6 right-6 md:left-8 md:right-8 mt-2.5 p-3.5 rounded-2xl bg-brand-black/92 backdrop-blur-2xl border border-brand-acid/20 shadow-[var(--shadow-elevated)] lg:hidden z-40">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {siteConfig.nav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border flex items-center justify-between active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid ${
                      isActive
                        ? "text-brand-paper bg-brand-emerald/25 border-brand-acid/35"
                        : "text-brand-paper/80 border-transparent hover:text-brand-paper hover:bg-brand-moss/60"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
