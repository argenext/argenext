import type { LegalDoc, LegalKind } from "@/lib/legal";
import { LEGAL_NAME, type Language } from "@/lib/site";

const ENTITY = LEGAL_NAME;

const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const REVENUECAT_PRIVACY = "https://www.revenuecat.com/privacy/";
const ADMOB_DATA_DISCLOSURE = "https://developers.google.com/admob/android/privacy/play-data-disclosure";
const CAST_DATA_DISCLOSURE = "https://developers.google.com/cast/docs/android_sender/data_disclosure";
const REVENUECAT_SECURITY = "https://www.revenuecat.com/security-and-compliance";
const REVENUECAT_DATA_SAFETY =
  "https://www.revenuecat.com/docs/platform-resources/google-platform-resources/google-plays-data-safety";
const GOOGLE_PLAY_REFUNDS = "https://support.google.com/googleplay/answer/2479637";

export const zivmoLegal: Record<LegalKind, Record<Language, LegalDoc>> = {
  privacy: {
    en: {
      title: "Zivmo Privacy Policy",
      description: "How the Zivmo app handles your data.",
      intro: `Zivmo is an app by ${ENTITY} ("Argenext", "we"). This page explains what the app does with your data.`,
      updated: "2026-12-24",
      updatedLabel: "Last updated",
      contactLabel: "Contact",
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
          heading: "On your phone",
          paragraphs: [
            "Zivmo asks for access to your photos, videos and music to show and play them. Settings and the last TV you used are saved on your phone. They are removed when you uninstall the app.",
          ],
        },
        {
          heading: "Google Cast",
          paragraphs: [
            "Zivmo uses the Google Cast SDK to find your TV and start casting. The SDK sends device discovery and session events, and phone and app information, to Google. Google states that this data is anonymous, encrypted in transit and not shared with third parties. This collection cannot be turned off.",
            "Your photos, videos and music are not sent to Google.",
          ],
          links: [{ label: "Google Cast SDK: data disclosure", href: CAST_DATA_DISCLOSURE }],
        },
        {
          heading: "Ads and consent (free version)",
          paragraphs: [
            "The free version shows ads from Google AdMob. A consent form from Google User Messaging Platform (UMP) is shown in the app.",
            "The Google Mobile Ads SDK collects and shares: your IP address (it can show your approximate location), your interactions with the app, diagnostic information, and device identifiers such as the advertising ID. Google uses this data for advertising, analytics and fraud prevention.",
            "You can reset or delete the advertising ID in the Android settings. Google processes data for these services under Google's own privacy policy.",
          ],
          links: [
            { label: "Google Privacy Policy", href: GOOGLE_PRIVACY },
            { label: "Google AdMob: data collected by the Google Mobile Ads SDK", href: ADMOB_DATA_DISCLOSURE },
          ],
        },
        {
          heading: "Premium subscription",
          paragraphs: [
            "The Premium subscription is sold through Google Play, using Google Play Billing, and RevenueCat. RevenueCat is not used until you first open the plan screen. After that it can run again to check your subscription.",
            "RevenueCat receives your purchase history and a random app user ID, to check your subscription. We do not receive your card details. Each provider processes data under its own privacy policy.",
          ],
          links: [
            { label: "Google Privacy Policy (Google Play Billing)", href: GOOGLE_PRIVACY },
            { label: "RevenueCat Privacy Policy", href: REVENUECAT_PRIVACY },
          ],
        },
        {
          heading: "Storage and deletion",
          paragraphs: [
            "We run no server that stores app data. Google and RevenueCat keep data under their own policies. To delete subscription data or an e-mail you sent us, write to the contact address below.",
          ],
        },
        {
          heading: "Security",
          paragraphs: [
            "Data that Google (AdMob) and RevenueCat process is encrypted in transit, according to their official documents.",
            "Your photos, videos and music go to your TV over your local network. We do not claim that this local transfer is encrypted.",
          ],
          links: [
            { label: "Google AdMob: data collected by the Google Mobile Ads SDK", href: ADMOB_DATA_DISCLOSURE },
            { label: "RevenueCat: security and compliance", href: REVENUECAT_SECURITY },
            { label: "RevenueCat: Google Play data safety", href: REVENUECAT_DATA_SAFETY },
          ],
        },
      ],
    },
    tr: {
      title: "Zivmo Gizlilik Politikası",
      description: "Zivmo uygulamasının verilerinizi nasıl işlediği.",
      intro: `Zivmo, ${ENTITY} ("Argenext", "biz") tarafından sunulan bir uygulamadır. Bu sayfa, uygulamanın verilerinizle ne yaptığını açıklar.`,
      updated: "2026-12-24",
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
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
          heading: "Telefonunuzda",
          paragraphs: [
            "Zivmo, fotoğraflarınızı, videolarınızı ve müziğinizi göstermek ve oynatmak için bunlara erişim izni ister. Ayarlar ve son kullandığınız televizyon telefonunuza kaydedilir. Uygulamayı kaldırdığınızda silinir.",
          ],
        },
        {
          heading: "Google Cast",
          paragraphs: [
            "Zivmo, televizyonunuzu bulmak ve yayını başlatmak için Google Cast SDK'yı kullanır. SDK; cihaz bulma ve oturum olaylarını, telefon ve uygulama bilgisini Google'a gönderir. Google bu verinin anonim olduğunu, şifreli iletildiğini ve üçüncü taraflarla paylaşılmadığını belirtir. Bu toplama kapatılamaz.",
            "Fotoğraflarınız, videolarınız ve müziğiniz Google'a gönderilmez.",
          ],
          links: [{ label: "Google Cast SDK: veri açıklaması (İngilizce)", href: CAST_DATA_DISCLOSURE }],
        },
        {
          heading: "Reklamlar ve onay (ücretsiz sürüm)",
          paragraphs: [
            "Ücretsiz sürüm Google AdMob reklamları gösterir. Uygulamada Google User Messaging Platform (UMP) onay formu gösterilir.",
            "Google Mobile Ads SDK şunları toplar ve paylaşır: IP adresiniz (yaklaşık konumunuzu gösterebilir), uygulamayla etkileşimleriniz, tanılama bilgileri ve reklam kimliği gibi cihaz tanımlayıcıları. Google bu verileri reklam, analiz ve dolandırıcılığı önleme amaçlarıyla kullanır.",
            "Reklam kimliğini Android ayarlarından sıfırlayabilir veya silebilirsiniz. Google bu hizmetler için verileri kendi gizlilik politikası kapsamında işler.",
          ],
          links: [
            { label: "Google Gizlilik Politikası", href: GOOGLE_PRIVACY },
            { label: "Google AdMob: Google Mobile Ads SDK'nın topladığı veriler (İngilizce)", href: ADMOB_DATA_DISCLOSURE },
          ],
        },
        {
          heading: "Premium abonelik",
          paragraphs: [
            "Premium abonelik Google Play üzerinden, Google Play Billing ve RevenueCat kullanılarak satılır. RevenueCat, plan ekranını ilk kez açana kadar kullanılmaz. Sonrasında aboneliğinizi kontrol etmek için yeniden çalışabilir.",
            "RevenueCat, aboneliğinizi kontrol etmek için satın alma geçmişinizi ve rastgele bir uygulama kullanıcı kimliğini alır. Kart bilgilerinizi almayız. Her sağlayıcı verileri kendi gizlilik politikası kapsamında işler.",
          ],
          links: [
            { label: "Google Gizlilik Politikası (Google Play Billing)", href: GOOGLE_PRIVACY },
            { label: "RevenueCat Gizlilik Politikası", href: REVENUECAT_PRIVACY },
          ],
        },
        {
          heading: "Saklama ve silme",
          paragraphs: [
            "Uygulama verilerini saklayan bir sunucu işletmeyiz. Google ve RevenueCat verileri kendi politikalarına göre saklar. Abonelik verilerinin veya bize gönderdiğiniz bir e-postanın silinmesi için aşağıdaki iletişim adresine yazın.",
          ],
        },
        {
          heading: "Güvenlik",
          paragraphs: [
            "Google (AdMob) ve RevenueCat'in işlediği veriler, resmi belgelerine göre aktarım sırasında şifrelenir.",
            "Fotoğraflarınız, videolarınız ve müziğiniz televizyonunuza yerel ağınız üzerinden gider. Bu yerel aktarımın şifreli olduğunu iddia etmeyiz.",
          ],
          links: [
            { label: "Google AdMob: Google Mobile Ads SDK'nın topladığı veriler (İngilizce)", href: ADMOB_DATA_DISCLOSURE },
            { label: "RevenueCat: güvenlik ve uyumluluk (İngilizce)", href: REVENUECAT_SECURITY },
            { label: "RevenueCat: Google Play veri güvenliği (İngilizce)", href: REVENUECAT_DATA_SAFETY },
          ],
        },
      ],
    },
  },
  terms: {
    en: {
      title: "Zivmo Terms of Use",
      description: "The terms for using the Zivmo app.",
      intro: `Zivmo is an app by ${ENTITY} ("Argenext", "we"). By using the app you accept these terms.`,
      updatedLabel: "Last updated",
      contactLabel: "Contact",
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
            "Premium is a subscription sold through Google Play, using Google Play Billing and RevenueCat. It has a yearly plan and a weekly plan. The yearly plan can start with a 7-day free trial.",
            "The subscription renews automatically until you cancel it in Google Play. The price is shown before you buy. Uninstalling the app does not cancel the subscription. Purchases, payments and refunds follow Google Play's rules.",
          ],
          links: [{ label: "Google Play refund policies", href: GOOGLE_PLAY_REFUNDS }],
        },
        {
          heading: "Your content and your TV",
          paragraphs: [
            "Cast only content that you have the right to use. Not every TV or file format works.",
          ],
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
      intro: `Zivmo, ${ENTITY} ("Argenext", "biz") tarafından sunulan bir uygulamadır. Uygulamayı kullanarak bu koşulları kabul edersiniz.`,
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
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
            "Premium, Google Play üzerinden Google Play Billing ve RevenueCat kullanılarak satılan bir aboneliktir. Yıllık ve haftalık planı vardır. Yıllık plan 7 günlük ücretsiz denemeyle başlayabilir.",
            "Abonelik, Google Play'de iptal edene kadar otomatik olarak yenilenir. Fiyat, satın almadan önce gösterilir. Uygulamayı kaldırmak aboneliği iptal etmez. Satın alma, ödeme ve iadeler Google Play kurallarına tabidir.",
          ],
          links: [{ label: "Google Play iade politikaları", href: GOOGLE_PLAY_REFUNDS }],
        },
        {
          heading: "İçeriğiniz ve televizyonunuz",
          paragraphs: [
            "Yalnızca kullanma hakkına sahip olduğunuz içerikleri yayınlayın. Her televizyon veya dosya biçimi çalışmayabilir.",
          ],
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
