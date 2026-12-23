import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — ${siteConfig.tagline.id}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description.id,
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    images: [
      {
        url: "/images/hero/indonesia-coffee-highland.jpg",
        width: 1920,
        height: 1280,
        alt: "Koffiea Origin — Indonesian Coffee Encyclopedia & Atlas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="flex min-h-dvh flex-col bg-bg-page font-sans text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}
