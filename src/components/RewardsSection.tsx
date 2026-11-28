import Image from "next/image";
import { siteConfig } from "@/data/site";
import { PixelCanvas } from "./PixelCanvas";

export function RewardsSection() {
  return (
    <section
      id="rewards"
      className="relative w-full bg-[#010814] pt-10 pb-10 md:py-20 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="whitespace-nowrap text-[clamp(1.1rem,4.8vw,2.5rem)] md:text-5xl lg:text-6xl font-extrabold title-gradient tracking-tight leading-[1.05] mb-6">
            {siteConfig.rewards.heading}
          </h2>
          <p className="text-white/50 text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed">
            {siteConfig.rewards.subtitle}
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch justify-center gap-6">
          {siteConfig.rewards.items.map((award) => {
            const isChampion = award.tier === "gold";

            const orderClass =
              award.tier === "gold"
                ? "order-1 md:order-2 md:flex-[1.05] md:scale-[1.05] z-10"
                : award.tier === "silver"
                  ? "order-2 md:order-1 md:flex-1"
                  : "order-3 md:order-3 md:flex-1";

            return (
              <div
                key={award.rank}
                className={`${orderClass} group transition-transform duration-500`}
              >
                <div
                  className={`relative h-full rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden transition-all duration-500 ${
                    isChampion
                      ? "min-h-[460px] md:min-h-[480px]"
                      : "min-h-[380px]"
                  }`}
                  style={{
                    background:
                      "linear-gradient(145deg, rgb(3, 17, 38) 0%, rgb(1, 6, 16) 100%)",
                    backdropFilter: "blur(32px) saturate(1.6)",
                    WebkitBackdropFilter: "blur(32px) saturate(1.6)",
                    border: isChampion
                      ? `1px solid ${award.borderRgba}`
                      : "1px solid rgba(255, 255, 255, 0.06)",
                    boxShadow: isChampion
                      ? "0 0 0 1px rgba(212, 175, 55, 0.16), 0 0 40px rgba(212, 175, 55, 0.10)"
                      : "none",
                  }}
                >
                  <PixelCanvas
                    colors={award.colors}
                    gap={12}
                    speed={28}
                    opacity={0.35}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full blur-3xl transition-opacity duration-500 opacity-25 group-hover:opacity-55"
                    style={{
                      background: `radial-gradient(circle, ${award.glowRgba} 0%, transparent 70%)`,
                      opacity: isChampion ? 0.38 : undefined,
                    }}
                  />

                  <div className="relative z-20 flex flex-col items-center text-center my-auto py-4">
                    <div
                      className="relative flex items-center justify-center mb-6"
                      style={{
                        width: isChampion ? "108px" : "86px",
                        height: isChampion ? "108px" : "86px",
                      }}
                    >
                      <Image
                        src={award.badge}
                        alt={`${award.rank} Place Badge`}
                        width={isChampion ? 108 : 86}
                        height={isChampion ? 108 : 86}
                        className="w-full h-full object-contain"
                        style={{
                          filter: `drop-shadow(0 4px 16px ${award.accentHex}60)`,
                        }}
                      />
                    </div>

                    <div
                      className="font-extrabold tracking-tight leading-none mb-2"
                      style={{
                        fontFamily:
                          "'TT Hoves Pro Expanded', 'TT Hoves Pro', sans-serif",
                        fontSize: isChampion ? "3.5rem" : "2.75rem",
                        background: `linear-gradient(180deg, ${award.accentHex} 0%, rgba(255,255,255,0.78) 100%)`,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {award.rank}
                    </div>

                    <h3 className="text-sm md:text-base font-bold text-white mb-5 tracking-wide">
                      {award.title}
                    </h3>

                    <div
                      className="font-black text-white tracking-tight"
                      style={{
                        fontFamily:
                          "'TT Hoves Pro Expanded', 'TT Hoves Pro', sans-serif",
                        fontSize: isChampion
                          ? "clamp(1.85rem, 3.2vw, 2.5rem)"
                          : "clamp(1.5rem, 2.5vw, 2rem)",
                        lineHeight: 1.1,
                        textShadow: `0 0 22px ${award.glowRgba}`,
                      }}
                    >
                      {award.prize}
                    </div>

                    <span className="mt-2.5 text-[10px] font-bold tracking-[0.22em] text-white/45 uppercase">
                      {award.sublabel}
                    </span>
                  </div>

                  <div className="border-t border-white/5 pt-4 text-center relative z-20">
                    <span className="text-[10px] text-white/30 tracking-widest font-semibold">
                      {award.footer}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-white/40 text-xs mt-12 tracking-wide font-medium leading-relaxed max-w-2xl mx-auto">
          {siteConfig.rewards.perks}
        </p>
      </div>
    </section>
  );
}
