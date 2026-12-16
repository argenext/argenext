import type { LegalDoc, LegalKind } from "@/lib/legal";
import type { Language } from "@/lib/translations";

const ENTITY = "ARGENEXT BİLİŞİM TEKNOLOJİLERİ LİMİTED ŞİRKETİ";

const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const REVENUECAT_PRIVACY = "https://www.revenuecat.com/privacy/";
const GOOGLE_PLAY_REFUNDS = "https://support.google.com/googleplay/answer/2479637";

export const zivmoLegal: Record<LegalKind, Record<Language, LegalDoc>> = {
  privacy: {
    en: {
      title: "Zivmo Privacy Policy",
      description: "How the Zivmo app handles your data.",
      intro: `Zivmo is an app by ${ENTITY} ("ArgeNext", "we"). This page explains what the app does with your data.`,
      updatedLabel: "Last updated",
      contactLabel: "Contact",
      otherLanguageLabel: "Türkçe",
      homeLabel: "← argenext.com",
      sections: [
        {
          heading: "No account",
          paragraphs: ["Zivmo does not create an account. You do not sign up or log in."],
        },
        {
          heading: "Your photos, videos and music",
          paragraphs: [
            "Your photos, videos and music never leave your phone to the internet. They are sent only to your TV on your home network.",
          ],
        },
        {
          heading: "Ads and consent (free version)",
          paragraphs: [
            "The free version shows ads from Google AdMob. A consent form from Google User Messaging Platform (UMP) is shown in the app. Google processes data for these services under Google's own privacy policy.",
          ],
          links: [{ label: "Google Privacy Policy", href: GOOGLE_PRIVACY }],
        },
        {
          heading: "Premium subscription",
          paragraphs: [
            "The Premium subscription is sold through Google Play, using Google Play Billing, and RevenueCat. RevenueCat runs only when you open the plan screen. Each provider processes data under its own privacy policy.",
          ],
          links: [
            { label: "Google Privacy Policy (Google Play Billing)", href: GOOGLE_PRIVACY },
            { label: "RevenueCat Privacy Policy", href: REVENUECAT_PRIVACY },
          ],
        },
      ],
    },
    tr: {
      title: "Zivmo Gizlilik Politikası",
      description: "Zivmo uygulamasının verilerinizi nasıl işlediği.",
      intro: `Zivmo, ${ENTITY} ("ArgeNext", "biz") tarafından sunulan bir uygulamadır. Bu sayfa, uygulamanın verilerinizle ne yaptığını açıklar.`,
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
      otherLanguageLabel: "English",
      homeLabel: "← argenext.com",
      sections: [
        {
          heading: "Hesap yok",
          paragraphs: ["Zivmo hesap oluşturmaz. Kayıt olmanız veya giriş yapmanız gerekmez."],
        },
        {
          heading: "Fotoğraflarınız, videolarınız ve müziğiniz",
          paragraphs: [
            "Fotoğraflarınız, videolarınız ve müziğiniz telefonunuzdan internete çıkmaz. Yalnızca ev ağınızdaki televizyonunuza gönderilir.",
          ],
        },
        {
          heading: "Reklamlar ve onay (ücretsiz sürüm)",
          paragraphs: [
            "Ücretsiz sürüm Google AdMob reklamları gösterir. Uygulamada Google User Messaging Platform (UMP) onay formu gösterilir. Google bu hizmetler için verileri kendi gizlilik politikası kapsamında işler.",
          ],
          links: [{ label: "Google Gizlilik Politikası", href: GOOGLE_PRIVACY }],
        },
        {
          heading: "Premium abonelik",
          paragraphs: [
            "Premium abonelik Google Play üzerinden, Google Play Billing ve RevenueCat kullanılarak satılır. RevenueCat yalnızca plan ekranını açtığınızda çalışır. Her sağlayıcı verileri kendi gizlilik politikası kapsamında işler.",
          ],
          links: [
            { label: "Google Gizlilik Politikası (Google Play Billing)", href: GOOGLE_PRIVACY },
            { label: "RevenueCat Gizlilik Politikası", href: REVENUECAT_PRIVACY },
          ],
        },
      ],
    },
  },
  terms: {
    en: {
      title: "Zivmo Terms of Use",
      description: "The terms for using the Zivmo app.",
      intro: `Zivmo is an app by ${ENTITY} ("ArgeNext", "we"). By using the app you accept these terms.`,
      updatedLabel: "Last updated",
      contactLabel: "Contact",
      otherLanguageLabel: "Türkçe",
      homeLabel: "← argenext.com",
      sections: [
        {
          heading: "The app",
          paragraphs: [
            "Zivmo needs no account. It sends your photos, videos and music to your TV on your home network.",
          ],
        },
        {
          heading: "Free version",
          paragraphs: [
            "The free version shows ads (Google AdMob) and a consent form (Google UMP).",
          ],
        },
        {
          heading: "Premium subscription",
          paragraphs: [
            "Premium is a subscription sold through Google Play, using Google Play Billing and RevenueCat. Purchases, payments and refunds follow Google Play's rules.",
          ],
          links: [{ label: "Google Play refund policies", href: GOOGLE_PLAY_REFUNDS }],
        },
        {
          heading: "Your data",
          paragraphs: ["How the app handles data is described in the Zivmo Privacy Policy."],
          links: [{ label: "Zivmo Privacy Policy", href: "/zivmo/privacy" }],
        },
      ],
    },
    tr: {
      title: "Zivmo Kullanım Koşulları",
      description: "Zivmo uygulamasını kullanma koşulları.",
      intro: `Zivmo, ${ENTITY} ("ArgeNext", "biz") tarafından sunulan bir uygulamadır. Uygulamayı kullanarak bu koşulları kabul edersiniz.`,
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
      otherLanguageLabel: "English",
      homeLabel: "← argenext.com",
      sections: [
        {
          heading: "Uygulama",
          paragraphs: [
            "Zivmo hesap gerektirmez. Fotoğraflarınızı, videolarınızı ve müziğinizi ev ağınızdaki televizyonunuza gönderir.",
          ],
        },
        {
          heading: "Ücretsiz sürüm",
          paragraphs: [
            "Ücretsiz sürüm reklam (Google AdMob) ve onay formu (Google UMP) gösterir.",
          ],
        },
        {
          heading: "Premium abonelik",
          paragraphs: [
            "Premium, Google Play üzerinden Google Play Billing ve RevenueCat kullanılarak satılan bir aboneliktir. Satın alma, ödeme ve iadeler Google Play kurallarına tabidir.",
          ],
          links: [{ label: "Google Play iade politikaları", href: GOOGLE_PLAY_REFUNDS }],
        },
        {
          heading: "Verileriniz",
          paragraphs: ["Uygulamanın verileri nasıl işlediği Zivmo Gizlilik Politikası'nda açıklanmıştır."],
          links: [{ label: "Zivmo Gizlilik Politikası", href: "/zivmo/privacy/tr" }],
        },
      ],
    },
  },
};
