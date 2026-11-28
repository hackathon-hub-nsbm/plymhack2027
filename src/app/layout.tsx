import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hackx.lk"),
  title: siteConfig.meta.title,
  description: siteConfig.meta.description,
  keywords: [...siteConfig.meta.keywords],
  icons: {
    icon: siteConfig.meta.favicon,
    shortcut: siteConfig.meta.favicon,
    apple: siteConfig.meta.favicon,
  },
  openGraph: {
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    siteName: siteConfig.meta.siteName,
    type: "website",
    images: [
      {
        url: siteConfig.meta.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.meta.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [siteConfig.meta.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased bg-brand-black text-white">{children}</body>
    </html>
  );
}
