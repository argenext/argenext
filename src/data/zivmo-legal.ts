import type { LegalDoc, LegalKind } from "@/lib/legal";
import { familyLegal } from "@/data/family-legal";
import { LEGAL_ADDRESS, LEGAL_NAME, type Language } from "@/lib/site";

const ENTITY = LEGAL_NAME;
const { en, tr } = familyLegal;

const CAST_DATA_DISCLOSURE = "https://developers.google.com/cast/docs/android_sender/data_disclosure";

export const zivmoLegal: Record<LegalKind, Record<Language, LegalDoc>> = {
  privacy: {
    en: {
      title: "Zivmo Privacy Policy",
      description: "How the Zivmo app handles your data.",
      intro: `Zivmo is an app by ${ENTITY} ("Argenext", "we"), ${LEGAL_ADDRESS}. We are the data controller. This page says which data the app uses, why, who receives it and which rights you have (Article 10 of the Turkish Personal Data Protection Law No. 6698, KVKK, and Article 13 of the GDPR).`,
      updated: "2026-12-30",
      updatedLabel: "Last updated",
      contactLabel: "Contact",
      sections: [
        {
          heading: "In short",
          paragraphs: [
            "There is no account. Your photos, videos and music go only to your TV, and no server of ours keeps them.",
            "The free version shows ads from Google AdMob. Premium has no ads.",
            "Google, RevenueCat and our host Vercel receive the technical data described below. You can change your answer about ads at any time in Settings > Privacy options, when that entry is shown.",
          ],
        },
        {
          heading: "Your photos, videos and music",
          paragraphs: [
            "Your photos, videos and music never leave your phone to the internet. They are sent only to your TV on your home network.",
            "The same goes for subtitles. When you play a video, the app looks for .srt and .vtt files in the same folder and sends the one that belongs to the video to your TV.",
          ],
        },
        {
          heading: "On your phone",
          paragraphs: [
            "Zivmo asks for access to your photos, videos and music to show and play them. Settings, the last TV you used and the names you give your TVs are saved on your phone. They are removed when you uninstall the app.",
          ],
        },
        {
          heading: "Screen mirroring",
          paragraphs: [
            "The button “Choose TV” opens your phone's own mirroring window, and your phone does the mirroring.",
            "With “Show in a browser”, Zivmo sends the picture of your screen to a browser on the same Wi-Fi. This starts only after you tap the button and answer Android's own question, and the browser needs the code on your phone. Everything on your screen can be seen, also messages and passwords. The picture goes through your network without encryption. It is not recorded and does not reach us.",
            "If you switch on the sound, the sound that your apps play goes to the same browser. Android asks for the microphone permission for this. Zivmo does not open the microphone and records nothing.",
          ],
        },
        {
          heading: "Google Cast",
          paragraphs: [
            "Zivmo uses the Google Cast SDK to find your TV and start casting. The SDK sends device discovery and session events, and phone and app information, to Google. Google states that this data is anonymous, encrypted in transit and not shared with third parties. This collection cannot be turned off.",
            "Your photos, videos and music are not sent to Google.",
          ],
          links: [
            { label: "Google Cast SDK: data disclosure", href: CAST_DATA_DISCLOSURE },
          ],
        },
        en.ads,
        en.premium,
        en.settingsFile,
        en.iphonePrivacy("look for devices on your local network, and before it may open your photos and videos"),
        en.sister("Zivmo", "Zivmo Remote"),
        en.basis("finding your TV, casting, and checking your purchase"),
        en.recipients("ads, Google Cast, Google Play"),
        en.storage,
        en.rights,
        en.children("Zivmo"),
        en.security(
          "Your photos, videos, music and the picture of your screen go through your local network. We do not claim that this local transfer is encrypted. Use mirroring only on a Wi-Fi that you trust.",
        ),
      ],
    },
    tr: {
      title: "Zivmo Gizlilik Politikası",
      description: "Zivmo uygulamasının verilerinizi nasıl işlediği.",
      intro: `Zivmo, ${ENTITY} ("Argenext", "biz"; ${LEGAL_ADDRESS}) tarafından sunulan bir uygulamadır. Veri sorumlusu biziz. Bu sayfa, uygulamanın hangi verileri neden kullandığını, kimlerin aldığını ve haklarınızı açıklar (6698 sayılı Kişisel Verilerin Korunması Kanunu, KVKK, madde 10 ve GDPR madde 13).`,
      updated: "2026-12-30",
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
      sections: [
        {
          heading: "Kısaca",
          paragraphs: [
            "Hesap yoktur. Fotoğraflarınız, videolarınız ve müziğiniz yalnızca televizyonunuza gider; bunları saklayan bir sunucumuz yoktur.",
            "Ücretsiz sürüm Google AdMob reklamları gösterir. Premium'da reklam yoktur.",
            "Google, RevenueCat ve barındırma sağlayıcımız Vercel aşağıda anlatılan teknik verileri alır. Reklamlarla ilgili yanıtınızı, bu satır göründüğünde, Ayarlar > Gizlilik seçenekleri bölümünden istediğiniz zaman değiştirebilirsiniz.",
          ],
        },
        {
          heading: "Fotoğraflarınız, videolarınız ve müziğiniz",
          paragraphs: [
            "Fotoğraflarınız, videolarınız ve müziğiniz telefonunuzdan internete çıkmaz. Yalnızca ev ağınızdaki televizyonunuza gönderilir.",
            "Altyazılar için de aynısı geçerlidir. Bir video oynattığınızda uygulama aynı klasördeki .srt ve .vtt dosyalarına bakar ve videoya ait olanı televizyonunuza gönderir.",
          ],
        },
        {
          heading: "Telefonunuzda",
          paragraphs: [
            "Zivmo, fotoğraflarınızı, videolarınızı ve müziğinizi göstermek ve oynatmak için bunlara erişim izni ister. Ayarlar, son kullandığınız televizyon ve televizyonlarınıza verdiğiniz adlar telefonunuza kaydedilir. Uygulamayı kaldırdığınızda silinir.",
          ],
        },
        {
          heading: "Ekran yansıtma",
          paragraphs: [
            "“TV seç” düğmesi telefonunuzun kendi yansıtma penceresini açar; yansıtmayı telefonunuz yapar.",
            "“Tarayıcıda göster” seçeneğinde Zivmo, ekranınızın görüntüsünü aynı Wi-Fi ağındaki bir tarayıcıya gönderir. Bu yalnızca siz düğmeye dokunup Android'in kendi sorusunu yanıtladıktan sonra başlar ve tarayıcıda telefonunuzdaki kodun yazılması gerekir. Ekranınızdaki her şey görünür; mesajlar ve şifreler de. Görüntü ağınızda şifrelenmeden gider. Kaydedilmez ve bize ulaşmaz.",
            "Sesi açarsanız uygulamalarınızın çaldığı ses de aynı tarayıcıya gider. Android bunun için mikrofon izni ister. Zivmo mikrofonu açmaz ve hiçbir şey kaydetmez.",
          ],
        },
        {
          heading: "Google Cast",
          paragraphs: [
            "Zivmo, televizyonunuzu bulmak ve yayını başlatmak için Google Cast SDK'yı kullanır. SDK; cihaz bulma ve oturum olaylarını, telefon ve uygulama bilgisini Google'a gönderir. Google bu verinin anonim olduğunu, şifreli iletildiğini ve üçüncü taraflarla paylaşılmadığını belirtir. Bu toplama kapatılamaz.",
            "Fotoğraflarınız, videolarınız ve müziğiniz Google'a gönderilmez.",
          ],
          links: [
            { label: "Google Cast SDK: veri açıklaması (İngilizce)", href: CAST_DATA_DISCLOSURE },
          ],
        },
        tr.ads,
        tr.premium,
        tr.settingsFile,
        tr.iphonePrivacy("yerel ağınızdaki cihazları aramadan, fotoğraf ve videolarınızı açmadan"),
        tr.sister("Zivmo", "Zivmo Kumanda"),
        tr.basis("televizyonunuzu bulmak, yayını başlatmak ve satın almanızı kontrol etmek"),
        tr.recipients("reklam, Google Cast, Google Play"),
        tr.storage,
        tr.rights,
        tr.children("Zivmo"),
        tr.security(
          "Fotoğraflarınız, videolarınız, müziğiniz ve ekranınızın görüntüsü yerel ağınızdan geçer. Bu yerel aktarımın şifreli olduğunu iddia etmeyiz. Yansıtmayı yalnızca güvendiğiniz bir Wi-Fi ağında kullanın.",
        ),
      ],
    },
  },
  terms: {
    en: {
      title: "Zivmo Terms of Use",
      description: "The terms for using the Zivmo app.",
      intro: `Zivmo is an app by ${ENTITY} ("Argenext", "we"), ${LEGAL_ADDRESS}. By using the app you accept these terms. Rights that the law of your country gives you as a consumer stay as they are.`,
      updated: "2026-12-30",
      updatedLabel: "Last updated",
      contactLabel: "Contact",
      sections: [
        {
          heading: "The app",
          paragraphs: [
            "Zivmo needs no account. It sends your photos, videos and music to your TV on your home network, and it can show your phone's screen on a TV or in a browser on the same Wi-Fi.",
          ],
        },
        {
          heading: "Free version",
          paragraphs: [
            "Casting is free and not limited. The free version shows ads (Google AdMob) and, where the law asks for it, a consent form (Google UMP).",
            en.voluntaryAd,
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium removes the ads and opens the photo slideshow, playing several videos or songs in a row, and sound when you show the screen in a browser. It is sold through Google Play, using Google Play Billing and RevenueCat.",
            ...en.plans,
          ],
        },
        {
          ...en.cancel,
          links: [...(en.cancel.links ?? []), { label: "Zivmo help: cancel, refund, withdraw", href: "/zivmo/help#cancel" }],
        },
        en.iphoneTerms,
        en.consumers,
        {
          heading: "Your content and your TV",
          paragraphs: [
            "Cast only content that you have the right to use. Zivmo does not download films, music or subtitles. Not every TV or file format works, and some apps do not allow their screen or sound to be shown.",
            "When you show your screen in a browser, everybody who has the address and the code sees everything on it. Stop mirroring before you open something private.",
          ],
        },
        {
          heading: "Your data",
          paragraphs: [
            "How the app handles data is described in the Zivmo Privacy Policy.",
          ],
          links: [
            { label: "Zivmo Privacy Policy", href: "/zivmo/privacy" },
          ],
        },
      ],
    },
    tr: {
      title: "Zivmo Kullanım Koşulları",
      description: "Zivmo uygulamasını kullanma koşulları.",
      intro: `Zivmo, ${ENTITY} ("Argenext", "biz"; ${LEGAL_ADDRESS}) tarafından sunulan bir uygulamadır. Uygulamayı kullanarak bu koşulları kabul edersiniz. Ülkenizin hukukunun tüketici olarak size tanıdığı haklar saklıdır.`,
      updated: "2026-12-30",
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
      sections: [
        {
          heading: "Uygulama",
          paragraphs: [
            "Zivmo hesap gerektirmez. Fotoğraflarınızı, videolarınızı ve müziğinizi ev ağınızdaki televizyonunuza gönderir; telefonunuzun ekranını televizyonda veya aynı Wi-Fi ağındaki bir tarayıcıda gösterebilir.",
          ],
        },
        {
          heading: "Ücretsiz sürüm",
          paragraphs: [
            "Yayın ücretsizdir ve sınırı yoktur. Ücretsiz sürüm reklam (Google AdMob) ve hukukun istediği yerlerde onay formu (Google UMP) gösterir.",
            tr.voluntaryAd,
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium reklamları kaldırır; fotoğraf slayt gösterisini, birden fazla video veya şarkıyı sırayla oynatmayı ve ekranı tarayıcıda gösterirken sesi açar. Google Play üzerinden, Google Play Billing ve RevenueCat kullanılarak satılır.",
            ...tr.plans,
          ],
        },
        {
          ...tr.cancel,
          links: [...(tr.cancel.links ?? []), { label: "Zivmo yardım: iptal, iade ve cayma", href: "/zivmo/help/tr#cancel" }],
        },
        tr.iphoneTerms,
        tr.consumers,
        {
          heading: "İçeriğiniz ve televizyonunuz",
          paragraphs: [
            "Yalnızca kullanma hakkına sahip olduğunuz içerikleri yayınlayın. Zivmo film, müzik veya altyazı indirmez. Her televizyon veya dosya biçimi çalışmayabilir; bazı uygulamalar ekranının veya sesinin gösterilmesine izin vermez.",
            "Ekranınızı tarayıcıda gösterdiğinizde, adresi ve kodu bilen herkes ekrandaki her şeyi görür. Özel bir şey açmadan önce yansıtmayı bitirin.",
          ],
        },
        {
          heading: "Verileriniz",
          paragraphs: [
            "Uygulamanın verileri nasıl işlediği Zivmo Gizlilik Politikası'nda açıklanmıştır.",
          ],
          links: [
            { label: "Zivmo Gizlilik Politikası", href: "/zivmo/privacy/tr" },
          ],
        },
      ],
    },
  },
};
