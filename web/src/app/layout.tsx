import { AffirmBanner } from "@/components/sections/AffirmBanner";
import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StructuredData } from "@/components/seo/StructuredData";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import "./globals.css";

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" } as const;

export const metadata: Metadata = {
  ...createPageMetadata({
    description: site.description,
    path: "/",
  }),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} h-full`}>
      <body className="relative flex min-h-full flex-col antialiased">
        <StructuredData />
        <div className="ga5-frame relative z-10 flex min-h-full flex-1 flex-col">
          <SiteHeader />
          <main className="flex-1 min-w-0">{children}</main>
          <AffirmBanner />
          <SiteFooter />
          <MobileActionBar />
        </div>
      </body>
    </html>
  );
}
