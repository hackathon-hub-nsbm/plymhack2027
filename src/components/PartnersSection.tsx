import Image from "next/image";
import { siteConfig } from "@/data/site";

export function PartnersSection() {
  const repeated = [
    ...siteConfig.partners.items.map((item) => ({
      ...item,
      key: `a-${item.name}`,
    })),
    ...siteConfig.partners.items.map((item) => ({
      ...item,
      key: `b-${item.name}`,
    })),
  ];

  return (
    <section
      id="partners"
      className="relative w-full bg-brand-black pt-10 pb-12 md:py-20 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-center w-full mb-10 text-center gap-3">
          <span className="eyebrow">{siteConfig.partners.eyebrow}</span>
          <h2 className="whitespace-nowrap text-[clamp(1.5rem,6vw,2.5rem)] md:text-5xl xl:text-6xl font-extrabold title-gradient tracking-tight uppercase">
            {siteConfig.partners.heading}
          </h2>
          <p className="text-white/55 text-sm md:text-base font-light max-w-xl leading-relaxed">
            {siteConfig.partners.subtitle}
          </p>
          <div className="mt-2 h-px w-full max-w-sm bg-gradient-to-r from-transparent via-brand-sky/40 to-transparent" />
        </div>

        <div className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div
            className="partners-marquee-track flex w-max items-center"
            style={{ gap: "72px" }}
          >
            {repeated.map((partner) =>
              partner.href ? (
                <a
                  key={partner.key}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={partner.name}
                  className="flex h-20 w-40 shrink-0 items-center justify-center md:h-24 md:w-56 transition-transform duration-300 hover:scale-105"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={224}
                    height={96}
                    className="pointer-events-none max-h-full max-w-full w-auto h-auto select-none object-contain"
                  />
                </a>
              ) : (
                <div
                  key={partner.key}
                  className="flex h-20 w-40 shrink-0 items-center justify-center md:h-24 md:w-56"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={224}
                    height={96}
                    className="pointer-events-none max-h-full max-w-full w-auto h-auto select-none object-contain"
                  />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
