import type { Metadata } from "next";
import type { Language } from "@/lib/translations";

export const LEGAL_UPDATED = "2026-12-16";
export const LEGAL_CONTACT = "hello@argenext.com";
const baseUrl = "https://argenext.com";
const SHARE_IMAGE = "/opengraph-image";

export type LegalKind = "privacy" | "terms";

export type LegalLink = { label: string; href: string };

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  links?: LegalLink[];
};

export type LegalDoc = {
  title: string;
  description: string;
  intro: string;
  updatedLabel: string;
  contactLabel: string;
  otherLanguageLabel: string;
  homeLabel: string;
  sections: LegalSection[];
};

export function legalPath(product: string, kind: LegalKind, lang: Language) {
  return `/${product}/${kind}${lang === "tr" ? "/tr" : ""}`;
}

export function legalMetadata(
  product: string,
  kind: LegalKind,
  lang: Language,
  doc: LegalDoc,
): Metadata {
  const path = legalPath(product, kind, lang);
  return {
    title: `${doc.title} — ArgeNext`,
    description: doc.description,
    alternates: {
      canonical: path,
      languages: {
        en: legalPath(product, kind, "en"),
        tr: legalPath(product, kind, "tr"),
        "x-default": legalPath(product, kind, "en"),
      },
    },
    openGraph: {
      title: `${doc.title} — ArgeNext`,
      description: doc.description,
      url: `${baseUrl}${path}`,
      siteName: "ArgeNext",
      type: "article",
      locale: lang === "tr" ? "tr_TR" : "en_US",
      images: [{ url: SHARE_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${doc.title} — ArgeNext`,
      description: doc.description,
      images: [SHARE_IMAGE],
    },
  };
}
