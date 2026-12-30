import type { Metadata } from "next";
import {
  DM_Sans,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
  Poppins,
  Source_Sans_3,
  Source_Serif_4,
  Space_Grotesk,
  Unbounded,
} from "next/font/google";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { siteConfig } from "@/data/site";
import "./globals.css";
import "../styles/themes/lk.css";
import "../styles/themes/uk.css";
import "../styles/themes/eg.css";
import "../styles/themes/my.css";
import "../styles/themes/pk.css";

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

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans-3",
  display: "swap",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-source-serif-4",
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
      className={`${unbounded.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${plusJakartaSans.variable} ${dmSans.variable} ${poppins.variable} ${sourceSans3.variable} ${sourceSerif4.variable}`}
    >
      <body className="antialiased bg-brand-black text-brand-paper">
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}
