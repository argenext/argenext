import type { Metadata } from "next";
import { productPaths, type ProductSlug } from "@/data/apps";
import { pageMetadata } from "@/lib/metadata";
import { COMPANY, CONTACT_EMAIL, type Language } from "@/lib/site";

export const LEGAL_UPDATED = "2026-12-30";
export const LEGAL_CONTACT = CONTACT_EMAIL;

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
  /** Date of the last change when it differs from LEGAL_UPDATED. */
  updated?: string;
  updatedLabel: string;
  contactLabel: string;
  sections: LegalSection[];
};

export function legalMetadata(product: ProductSlug, kind: LegalKind, lang: Language, doc: LegalDoc): Metadata {
  return pageMetadata({
    lang,
    paths: productPaths(product, kind),
    title: `${doc.title} | ${COMPANY}`,
    description: doc.description,
    type: "article",
  });
}
