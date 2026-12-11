import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SupportFab } from "@/components/SupportFab";
import { siteConfig } from "@/data/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brandShort} ${siteConfig.year}：${siteConfig.itemCountLabel} Best Finds with QC Photos`,
    template: `%s | ${siteConfig.brandShort}`,
  },
  description:
    "Browse a fast Kakobuy spreadsheet-style catalog with QC photo previews, curated categories, and placeholder finds for kakobuywithqcs.",
  metadataBase: new URL(`https://${siteConfig.domain}`),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${sourceSerif.variable}`}>
        <AnnouncementBar />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <SupportFab />
      </body>
    </html>
  );
}
