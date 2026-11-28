import Image from "next/image";
import { siteConfig } from "@/data/site";

export function CriteriaSection() {
  return (
    <section
      id="criteria"
      className="relative w-full bg-[#010814] pt-6 pb-10 md:py-20 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="whitespace-nowrap text-[clamp(1.1rem,4.8vw,2.5rem)] md:text-5xl font-extrabold title-gradient mb-6 tracking-tight uppercase">
            {siteConfig.criteria.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.criteria.items.map((item) => (
            <div
              key={item.title}
              className="relative p-[1px] rounded-3xl bg-white/[0.12] overflow-hidden group transition-all duration-300"
            >
              <div className="relative p-6 sm:p-8 md:p-10 rounded-[23px] bg-[#010814] h-full w-full flex flex-col items-center text-center group-hover:bg-[#020d20] transition-colors duration-300 z-20">
                <div className="relative mx-auto size-40 md:size-48 mb-6 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `linear-gradient(to right, ${item.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${item.gridColor} 1px, transparent 1px)`,
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="absolute inset-0 m-auto flex size-28 md:size-36 items-center justify-center transition-transform duration-500 group-hover:scale-110">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={128}
                      height={128}
                      className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.4)]"
                    />
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-tight leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-white/50 font-light leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
