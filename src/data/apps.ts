import type { Language } from "@/lib/translations";

export type AppStatus = "coming-soon" | "available";

export type AppEntry = {
  slug: string;
  name: string;
  description: Record<Language, string>;
  status: AppStatus;
  storeUrl?: string;
  privacyPath?: string;
  termsPath?: string;
};

export const apps: AppEntry[] = [
  {
    slug: "zivmo",
    name: "Zivmo",
    description: {
      tr: "ArgeNext'ten yeni bir mobil uygulama. Detaylar yakında.",
      en: "A new mobile app from ArgeNext. Details soon.",
    },
    status: "coming-soon",
  },
];
