import type { Metadata } from "next";
import { COMPANY, SITE_URL, type Language } from "@/lib/site";

type Input = {
  lang: Language;
  paths: Record<Language, string>;
  title: string;
  description: string;
  type?: "website" | "article";
  /** Share image in public, without the language. */
  image?: string;
};

export function pageMetadata({ lang, paths, title, description, type = "website", image: file = "og" }: Input): Metadata {
  const image = { url: `/${file}-${lang}.png`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: paths[lang],
      languages: { en: paths.en, tr: paths.tr, "x-default": paths.en },
    },
    openGraph: {
      title,
      description,
      url: paths[lang],
      siteName: COMPANY,
      type,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
