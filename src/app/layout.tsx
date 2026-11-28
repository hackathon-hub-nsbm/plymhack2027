import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk, Unbounded } from "next/font/google";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { siteConfig } from "@/data/site";
import { loadBrandMetadataAssets } from "@/lib/media";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const brand = await loadBrandMetadataAssets();

  return {
    metadataBase: new URL("https://plymhack.hackathonhub.site"),
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    keywords: [...siteConfig.meta.keywords],
    ...(brand.favicon
      ? {
          icons: {
            icon: brand.favicon,
            shortcut: brand.favicon,
            apple: brand.favicon,
          },
        }
      : {}),
    openGraph: {
      title: siteConfig.meta.title,
      description: siteConfig.meta.description,
      siteName: siteConfig.meta.siteName,
      type: "website",
      ...(brand.eventLogo
        ? {
            images: [
              {
                url: brand.eventLogo,
                width: 1200,
                height: 630,
                alt: siteConfig.meta.siteName,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.meta.title,
      description: siteConfig.meta.description,
      ...(brand.eventLogo ? { images: [brand.eventLogo] } : {}),
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased bg-brand-black text-brand-paper">
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}
