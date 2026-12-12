import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk, Unbounded } from "next/font/google";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { siteConfig } from "@/data/site";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://plymhack.hackathonhub.site"),
  title: siteConfig.meta.title,
  description: siteConfig.meta.description,
  keywords: [...siteConfig.meta.keywords],
  icons: {
    icon: siteConfig.logos.favicon,
    shortcut: siteConfig.logos.favicon,
    apple: siteConfig.logos.favicon,
  },
  openGraph: {
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    siteName: siteConfig.meta.siteName,
    type: "website",
    images: [
      {
        url: siteConfig.logos.plymhack,
        width: 572,
        height: 837,
        alt: siteConfig.meta.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [siteConfig.logos.plymhack],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased bg-brand-black text-brand-paper">
        <div aria-hidden="true" className="site-grain" />
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}
