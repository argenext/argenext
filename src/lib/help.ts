import type { Metadata } from "next";
import { appOf, productPath, type ProductSlug } from "@/data/apps";
import zivmo from "@/content/zivmo-help.json";
import zivmoRemote from "@/content/zivmo-remote-help.json";
import { COMPANY, SITE_URL } from "@/lib/site";

/** The languages of the apps. English and Turkish have the full site around them. */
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
  film?: string;
  title: string;
  steps: string[];
  notes?: string[];
  premium?: boolean;
  more?: { title: string; facts: { title: string; text: string }[] };
};

/** {store} stands for Google Play or the App Store. */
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

/** Exported from the apps' own texts, so the page and the app say the same. */
export const helpTexts: Record<ProductSlug, Record<HelpLanguage, HelpText>> = { zivmo, "zivmo-remote": zivmoRemote };

export const helpLanguages = Object.keys(HELP_LANGUAGES) as HelpLanguage[];

/** The languages that only the help pages have. */
export const helpOnlyLanguages = helpLanguages.filter((lang) => lang !== "en" && lang !== "tr");

export const helpAlternates = (product: ProductSlug) =>
  Object.fromEntries(helpLanguages.map((lang) => [lang, productPath(product, "help", lang)])) as Record<HelpLanguage, string>;

export const helpName = (product: ProductSlug, lang: HelpLanguage) => appOf(product).name[lang === "tr" ? "tr" : "en"];

export function helpMetadata(product: ProductSlug, lang: HelpLanguage): Metadata {
  const { help, topics } = helpTexts[product][lang];
  const alternates = helpAlternates(product);
  const title = `${helpName(product, lang)}: ${help} | ${COMPANY}`;
  const description = topics.map((topic) => topic.title.replace(/[?.]$/, "")).join(", ");
  const image = { url: `/og-${product}-${lang === "tr" ? "tr" : "en"}.png`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: alternates[lang], languages: { ...alternates, "x-default": alternates.en } },
    openGraph: { title, description, url: alternates[lang], siteName: COMPANY, type: "article", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
