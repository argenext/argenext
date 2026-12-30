import type { Language } from "@/lib/site";

export type AppStatus = "in-preparation" | "available";

export type AppEntry = {
  slug: string;
  name: Record<Language, string>;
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
    name: { en: "Zivmo", tr: "Zivmo" },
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
  {
    slug: "zivmo-remote",
    name: { en: "Zivmo Remote", tr: "Zivmo Kumanda" },
    icon: "/apps/zivmo-remote.svg",
    description: {
      en: "An Android app that makes a phone the remote of the TV, over the Wi-Fi at home.",
      tr: "Telefonu, evdeki Wi-Fi üzerinden televizyonun kumandası yapan Android uygulaması.",
    },
    status: "in-preparation",
    privacyPath: { en: "/zivmo-remote/privacy", tr: "/zivmo-remote/privacy/tr" },
    termsPath: { en: "/zivmo-remote/terms", tr: "/zivmo-remote/terms/tr" },
  },
];
