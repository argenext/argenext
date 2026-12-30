import type { Language } from "@/lib/site";

export type ProductSlug = "zivmo" | "zivmo-remote";
export type AppStatus = "in-preparation" | "available";

export type AppEntry = {
  slug: ProductSlug;
  name: Record<Language, string>;
  /** File in public/apps. */
  icon: string;
  description: Record<Language, string>;
  status: AppStatus;
  /** The page in the store, as soon as the app is out there. */
  googlePlay?: string;
  appStore?: string;
};

/** The product library. A new product is one more entry here; its page and questions are in content/products.ts. */
export const apps: AppEntry[] = [
  {
    slug: "zivmo",
    name: { en: "Zivmo", tr: "Zivmo" },
    icon: "/apps/zivmo.svg",
    description: {
      en: "An Android app that plays the videos, photos and music on a phone on the TV.",
      tr: "Telefondaki video, fotoğraf ve müziği televizyonda açan Android uygulaması.",
    },
    status: "in-preparation",
  },
  {
    slug: "zivmo-remote",
    name: { en: "Zivmo Remote", tr: "Zivmo Kumanda" },
    icon: "/apps/zivmo-remote.svg",
    description: {
      en: "An Android app that makes a phone the remote of the TV, over the Wi-Fi at home.",
      tr: "Telefonu, evdeki Wi-Fi üzerinden televizyonun kumandası yapan Android uygulaması.",
    },
    status: "in-preparation",
  },
];

export const appOf = (slug: ProductSlug) => apps.find((app) => app.slug === slug)!;

/** The pages of a product. The apps and the stores link to them: these addresses never change. */
export const PRODUCT_PAGES = ["", "faq", "help", "privacy", "terms"] as const;
export type ProductPage = (typeof PRODUCT_PAGES)[number];

export function productPath(slug: ProductSlug, page: ProductPage, lang: string) {
  return `/${slug}${page && `/${page}`}${lang === "en" ? "" : `/${lang}`}`;
}

export function productPaths(slug: ProductSlug, page: ProductPage): Record<Language, string> {
  return { en: productPath(slug, page, "en"), tr: productPath(slug, page, "tr") };
}
