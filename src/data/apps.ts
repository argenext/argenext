import type { Language } from "@/lib/site";

export type AppStatus = "in-preparation" | "available";

export type AppEntry = {
  slug: string;
  name: string;
  /** File in public/apps. */
  icon: string;
  description: Record<Language, string>;
  status: AppStatus;
  storeUrl?: string;
  privacyPath?: Record<Language, string>;
  termsPath?: Record<Language, string>;
  helpPath?: Record<Language, string>;
};

/** The product library. A new product is one more entry here. */
export const apps: AppEntry[] = [
  {
    slug: "zivmo",
    name: "Zivmo",
    icon: "/apps/zivmo.svg",
    description: {
      en: "An Android app that plays the videos, photos and music on a phone on the TV.",
      tr: "Telefondaki video, fotoğraf ve müziği televizyonda açan Android uygulaması.",
    },
    status: "in-preparation",
    privacyPath: { en: "/zivmo/privacy", tr: "/zivmo/privacy/tr" },
    termsPath: { en: "/zivmo/terms", tr: "/zivmo/terms/tr" },
    helpPath: { en: "/zivmo/help", tr: "/zivmo/help/tr" },
  },
];
