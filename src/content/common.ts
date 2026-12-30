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
    founded: "Founded in 2024.",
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
    founded: "Kuruluş 2024.",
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
    help: "Help",
    privacy: "Privacy policy",
    terms: "Terms of use",
  },
  tr: {
    metaTitle: "Ürünler | Argenext",
    title: "Ürünler",
    intro: "Argenext'in geliştirdiği uygulamalar.",
    status: { "in-preparation": "Yayına hazırlanıyor", available: "Yayında" },
    help: "Yardım",
    privacy: "Gizlilik politikası",
    terms: "Kullanım koşulları",
  },
} as const satisfies Record<Language, unknown>;

export const productText = {
  en: {
    faq: "Questions and answers",
    does: "What it does",
    more: "Other pages",
    other: "Another question",
    about: (name: string) => `About ${name}`,
    screen: {
      zivmo: "the phone while a video plays on the TV",
      "zivmo-remote": "the keys of the TV on the phone",
    },
  },
  tr: {
    faq: "Sık sorulan sorular",
    does: "Neler yapar",
    more: "Diğer sayfalar",
    other: "Başka bir soru",
    about: (name: string) => `${name} hakkında`,
    screen: {
      zivmo: "televizyonda bir video oynarken telefonun ekranı",
      "zivmo-remote": "televizyonun tuşları telefonda",
    },
  },
} as const satisfies Record<Language, unknown>;
