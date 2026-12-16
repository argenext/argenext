import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/app/globals.css";
import { MouseSpotlight } from "@/components/MouseSpotlight";
import type { Language } from "@/lib/translations";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function RootShell({
  lang,
  children,
}: Readonly<{ lang: Language; children: React.ReactNode }>) {
  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MouseSpotlight />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
