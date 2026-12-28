import type { Language } from "@/lib/site";

export const common = {
  en: {
    skip: "Skip to content",
    mainNav: "Main menu",
    footerNav: "Footer",
    nav: [
      { label: "Services", href: "/#services" },
      { label: "Consulting", href: "/#consulting" },
      { label: "Products", href: "/#products" },
      { label: "Contact", href: "/#contact" },
    ],
    location: "Istanbul, Türkiye. Founded in 2024.",
    privacy: "Privacy",
    otherLanguage: "Türkçe",
  },
  tr: {
    skip: "İçeriğe geç",
    mainNav: "Ana menü",
    footerNav: "Alt menü",
    nav: [
      { label: "Hizmetler", href: "/tr#hizmetler" },
      { label: "Danışmanlık", href: "/tr#danismanlik" },
      { label: "Ürünler", href: "/tr#urunler" },
      { label: "İletişim", href: "/tr#iletisim" },
    ],
    location: "İstanbul, Türkiye. Kuruluş 2024.",
    privacy: "Gizlilik ve KVKK",
    otherLanguage: "English",
  },
} as const satisfies Record<Language, unknown>;

export const appsText = {
  en: {
    metaTitle: "Products | Argenext",
    title: "Products",
    intro: "Applications developed by Argenext.",
    status: { "in-preparation": "In preparation", available: "Available" },
    store: "Google Play",
    help: "Help",
    privacy: "Privacy policy",
    terms: "Terms of use",
  },
  tr: {
    metaTitle: "Ürünler | Argenext",
    title: "Ürünler",
    intro: "Argenext'in geliştirdiği uygulamalar.",
    status: { "in-preparation": "Yayına hazırlanıyor", available: "Yayında" },
    store: "Google Play",
    help: "Yardım",
    privacy: "Gizlilik politikası",
    terms: "Kullanım koşulları",
  },
} as const satisfies Record<Language, unknown>;
