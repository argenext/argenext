import { Archivo, Instrument_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/app/globals.css";
import type { Language } from "@/lib/site";

const display = Archivo({ variable: "--font-archivo", subsets: ["latin", "latin-ext"], axes: ["wdth"] });
const body = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin", "latin-ext"] });

export function RootShell({ lang, children }: Readonly<{ lang: Language; children: React.ReactNode }>) {
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
