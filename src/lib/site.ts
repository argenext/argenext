export type Language = "en" | "tr";

export const SITE_URL = "https://www.argenext.com";
export const COMPANY = "Argenext";
export const LEGAL_NAME = "ARGENEXT BİLİŞİM TEKNOLOJİLERİ LİMİTED ŞİRKETİ";
/** Registered address, as in the trade registry (23 December 2026). */
export const LEGAL_ADDRESS = "Cevizli Mah. Zuhal Cad. A Blok No: 46 İç Kapı No: 50, 34846 Maltepe/İstanbul, Türkiye";
export const CONTACT_EMAIL = "hello@argenext.com";

/** Every page that exists in both languages. Legal pages of apps keep their own addresses, see lib/legal.ts. */
export const PATHS = {
  home: { en: "/", tr: "/tr" },
  apps: { en: "/apps", tr: "/tr/apps" },
  privacy: { en: "/privacy", tr: "/tr/gizlilik" },
} as const satisfies Record<string, Record<Language, string>>;

export const other = (lang: Language): Language => (lang === "en" ? "tr" : "en");
