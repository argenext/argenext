import type { Metadata } from "next";
import texts from "@/content/zivmo-help.json";
import { COMPANY, SITE_URL } from "@/lib/site";

/** The languages of the Zivmo app. English and Turkish have the full site around them. */
export const HELP_LANGUAGES = {
  en: "English",
  tr: "Türkçe",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  pt: "Português",
  ru: "Русский",
} as const;

export type HelpLanguage = keyof typeof HELP_LANGUAGES;

export type HelpTopic = {
  id: string;
  film: string;
  title: string;
  steps: string[];
  notes?: string[];
  premium?: boolean;
  more?: { title: string; facts: { title: string; text: string }[] };
};

export type HelpText = {
  help: string;
  description: string;
  topics: HelpTopic[];
  purchases: {
    title: string;
    steps: string[];
    notes: string[];
    manage: string;
    refund: string;
    withdraw: { title: string; text: string; mail: string };
  };
  data: { title: string; facts: string[]; policy: string; terms: string; write: string };
};

/** Exported from the app's own texts, so the page and the app say the same. */
export const helpTexts = texts as Record<HelpLanguage, HelpText>;

export const helpLanguages = Object.keys(HELP_LANGUAGES) as HelpLanguage[];

/** The app links to these addresses: they never change. */
export const helpPath = (lang: HelpLanguage) => `/zivmo/help${lang === "en" ? "" : `/${lang}`}`;

export const helpAlternates = Object.fromEntries(helpLanguages.map((lang) => [lang, helpPath(lang)])) as Record<
  HelpLanguage,
  string
>;

export function helpMetadata(lang: HelpLanguage): Metadata {
  const { help, topics } = helpTexts[lang];
  const title = `Zivmo: ${help} | ${COMPANY}`;
  const description = topics.map((topic) => topic.title.replace(/[?.]$/, "")).join(", ");
  const image = { url: `/og-${lang === "tr" ? "tr" : "en"}.png`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: helpPath(lang), languages: { ...helpAlternates, "x-default": helpPath("en") } },
    openGraph: { title, description, url: helpPath(lang), siteName: COMPANY, type: "article", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
