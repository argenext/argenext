import type { LegalDoc, LegalKind } from "@/lib/legal";
import { LEGAL_ADDRESS, LEGAL_NAME, type Language } from "@/lib/site";

const ENTITY = LEGAL_NAME;

const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const REVENUECAT_PRIVACY = "https://www.revenuecat.com/privacy/";
const ADMOB_DATA_DISCLOSURE = "https://developers.google.com/admob/android/privacy/play-data-disclosure";
const CAST_DATA_DISCLOSURE = "https://developers.google.com/cast/docs/android_sender/data_disclosure";
const REVENUECAT_SECURITY = "https://www.revenuecat.com/security-and-compliance";
const REVENUECAT_DATA_SAFETY =
  "https://www.revenuecat.com/docs/platform-resources/google-platform-resources/google-plays-data-safety";
const GOOGLE_PLAY_REFUNDS = "https://support.google.com/googleplay/answer/2479637";
const GOOGLE_PLAY_SUBSCRIPTIONS = "https://play.google.com/store/account/subscriptions";
const VERCEL_PRIVACY = "https://vercel.com/legal/privacy-notice";

export const zivmoLegal: Record<LegalKind, Record<Language, LegalDoc>> = {
  privacy: {
    en: {
      title: "Zivmo Privacy Policy",
      description: "How the Zivmo app handles your data.",
      intro: `Zivmo is an app by ${ENTITY} ("Argenext", "we"), ${LEGAL_ADDRESS}. We are the data controller. This page says which data the app uses, why, who receives it and which rights you have (Article 10 of the Turkish Personal Data Protection Law No. 6698, KVKK, and Article 13 of the GDPR).`,
      updated: "2026-12-28",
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
        {
          heading: "Ads and consent (free version)",
          paragraphs: [
            "The free version shows ads from Google AdMob. Where the law asks for consent, a form from Google User Messaging Platform (UMP) asks you before ads are personalised. In Türkiye, ads are not personalised unless you agree in that form.",
            "The Google Mobile Ads SDK collects and shares: your IP address (it can show your approximate location), your interactions with the app, diagnostic information, and device identifiers such as the advertising ID. Google uses this data for advertising, analytics and fraud prevention. A video ad that you start yourself, to open locked features for a while, uses the same data.",
            "You can reset or delete the advertising ID in the Android settings. Google processes data for these services under Google's own privacy policy.",
          ],
          links: [
            { label: "Google Privacy Policy", href: GOOGLE_PRIVACY },
            { label: "Google AdMob: data collected by the Google Mobile Ads SDK", href: ADMOB_DATA_DISCLOSURE },
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium, as a subscription or as a lifetime plan, is sold through Google Play, using Google Play Billing, and RevenueCat. RevenueCat is not used until you first open the plan screen. After that it can run again to check your purchase.",
            "RevenueCat receives your purchase history and a random app user ID, to check your purchase. We do not receive your card details. Each provider processes data under its own privacy policy.",
          ],
          links: [
            { label: "Google Privacy Policy (Google Play Billing)", href: GOOGLE_PRIVACY },
            { label: "RevenueCat Privacy Policy", href: REVENUECAT_PRIVACY },
          ],
        },
        {
          heading: "Settings file",
          paragraphs: [
            "At most once a day, the app reads a small file from argenext.com. It says whether a part of the app has to be switched off, for example because it fails on some TVs. The request carries no ID and nothing about you. Our host Vercel sees your IP address and technical data, as with any visit to a website.",
          ],
          links: [
            { label: "Vercel privacy notice", href: VERCEL_PRIVACY },
          ],
        },
        {
          heading: "Why we process data, and the legal basis",
          paragraphs: [
            "To give you what you ask for: finding your TV, casting, and checking your purchase. Basis: performance of a contract (KVKK Article 5/2-c, GDPR Article 6/1-b).",
            "To show personalised ads. Basis: your consent (KVKK Article 5/1, GDPR Article 6/1-a). You can take it back at any time; this does not change what happened before.",
            "To show ads that are not personalised, to measure them and to prevent fraud, and to switch off a part of the app that fails. Basis: our legitimate interest in paying for the free version and keeping the app working (KVKK Article 5/2-f, GDPR Article 6/1-f).",
            "To answer your e-mails, requests and withdrawals, and to keep the records that the law asks for. Basis: legal obligation and contract (KVKK Article 5/2-ç and 5/2-c, GDPR Article 6/1-c and 6/1-b).",
          ],
        },
        {
          heading: "Who receives data, and where",
          paragraphs: [
            "Google (ads, Google Cast, Google Play), RevenueCat (purchases) and Vercel (hosting of the settings file) receive the data described above. They can process it outside Türkiye and outside the European Union, for example in the United States.",
            "We do not sell personal data. We share data with public authorities only when the law requires it.",
          ],
        },
        {
          heading: "Storage and deletion",
          paragraphs: [
            "We run no server that stores app data. Google, RevenueCat and Vercel keep data under their own policies.",
            "We keep your e-mails for as long as your request needs, and afterwards only for the periods the law requires. To delete purchase data at RevenueCat or an e-mail you sent us, write to the contact address below.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can ask whether we process your data, request access, correction or deletion, learn who received the data, object to a result that arises solely from automated analysis, and claim compensation for damage caused by unlawful processing (KVKK Article 11). If the GDPR applies to you, you can also object to processing, and ask for restriction and portability.",
            "Write to the contact address below. We answer within 30 days at the latest, free of charge. You can also complain to the Personal Data Protection Authority in Türkiye (KVKK) or to the supervisory authority of your country.",
            "We have no names or accounts. To find data about a purchase we may ask for the order number from Google Play.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "Zivmo is not made for children, and it is not directed at children under 13.",
          ],
        },
        {
          heading: "Security",
          paragraphs: [
            "Data that Google (AdMob) and RevenueCat process is encrypted in transit, according to their official documents.",
            "Your photos, videos, music and the picture of your screen go through your local network. We do not claim that this local transfer is encrypted. Use mirroring only on a Wi-Fi that you trust.",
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
      intro: `Zivmo, ${ENTITY} ("Argenext", "biz"; ${LEGAL_ADDRESS}) tarafından sunulan bir uygulamadır. Veri sorumlusu biziz. Bu sayfa, uygulamanın hangi verileri neden kullandığını, kimlerin aldığını ve haklarınızı açıklar (6698 sayılı Kişisel Verilerin Korunması Kanunu, KVKK, madde 10 ve GDPR madde 13).`,
      updated: "2026-12-28",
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
        {
          heading: "Reklamlar ve onay (ücretsiz sürüm)",
          paragraphs: [
            "Ücretsiz sürüm Google AdMob reklamları gösterir. Hukukun onay istediği yerlerde Google User Messaging Platform (UMP) formu, reklamlar kişiselleştirilmeden önce size sorar. Türkiye'de reklamlar, bu formda kabul etmediğiniz sürece kişiselleştirilmez.",
            "Google Mobile Ads SDK şunları toplar ve paylaşır: IP adresiniz (yaklaşık konumunuzu gösterebilir), uygulamayla etkileşimleriniz, tanılama bilgileri ve reklam kimliği gibi cihaz tanımlayıcıları. Google bu verileri reklam, analiz ve dolandırıcılığı önleme amaçlarıyla kullanır. Kilitli özellikleri bir süre açmak için kendi isteğinizle izlediğiniz reklam da aynı verileri kullanır.",
            "Reklam kimliğini Android ayarlarından sıfırlayabilir veya silebilirsiniz. Google bu hizmetler için verileri kendi gizlilik politikası kapsamında işler.",
          ],
          links: [
            { label: "Google Gizlilik Politikası", href: GOOGLE_PRIVACY },
            { label: "Google AdMob: Google Mobile Ads SDK'nın topladığı veriler (İngilizce)", href: ADMOB_DATA_DISCLOSURE },
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium, abonelik veya ömür boyu plan olarak Google Play üzerinden, Google Play Billing ve RevenueCat kullanılarak satılır. RevenueCat, plan ekranını ilk kez açana kadar kullanılmaz. Sonrasında satın almanızı kontrol etmek için yeniden çalışabilir.",
            "RevenueCat, satın almanızı kontrol etmek için satın alma geçmişinizi ve rastgele bir uygulama kullanıcı kimliğini alır. Kart bilgilerinizi almayız. Her sağlayıcı verileri kendi gizlilik politikası kapsamında işler.",
          ],
          links: [
            { label: "Google Gizlilik Politikası (Google Play Billing)", href: GOOGLE_PRIVACY },
            { label: "RevenueCat Gizlilik Politikası", href: REVENUECAT_PRIVACY },
          ],
        },
        {
          heading: "Ayar dosyası",
          paragraphs: [
            "Uygulama günde en çok bir kez argenext.com'dan küçük bir dosya okur. Bu dosya, örneğin bazı televizyonlarda hata veren bir bölümün kapatılması gerekip gerekmediğini söyler. İstek hiçbir kimlik ve sizinle ilgili hiçbir bilgi taşımaz. Barındırma sağlayıcımız Vercel, her web sitesi ziyaretinde olduğu gibi IP adresinizi ve teknik verileri görür.",
          ],
          links: [
            { label: "Vercel gizlilik bildirimi (İngilizce)", href: VERCEL_PRIVACY },
          ],
        },
        {
          heading: "Verileri neden işliyoruz ve hukuki sebep",
          paragraphs: [
            "İstediğiniz hizmeti vermek için: televizyonunuzu bulmak, yayını başlatmak ve satın almanızı kontrol etmek. Hukuki sebep: sözleşmenin ifası (KVKK madde 5/2-c, GDPR madde 6/1-b).",
            "Kişiselleştirilmiş reklam göstermek için. Hukuki sebep: açık rızanız (KVKK madde 5/1, GDPR madde 6/1-a). Rızanızı istediğiniz zaman geri alabilirsiniz; bu, öncesini etkilemez.",
            "Kişiselleştirilmemiş reklam göstermek, reklamları ölçmek, dolandırıcılığı önlemek ve hata veren bir bölümü kapatmak için. Hukuki sebep: ücretsiz sürümün masrafını karşılamak ve uygulamayı çalışır tutmaktaki meşru menfaatimiz (KVKK madde 5/2-f, GDPR madde 6/1-f).",
            "E-postalarınızı, başvurularınızı ve cayma bildirimlerinizi yanıtlamak ve kanunun istediği kayıtları tutmak için. Hukuki sebep: hukuki yükümlülük ve sözleşme (KVKK madde 5/2-ç ve 5/2-c, GDPR madde 6/1-c ve 6/1-b).",
          ],
        },
        {
          heading: "Verileri kimler, nerede alıyor",
          paragraphs: [
            "Yukarıda anlatılan verileri Google (reklam, Google Cast, Google Play), RevenueCat (satın alma) ve Vercel (ayar dosyasının barındırılması) alır. Bu şirketler verileri Türkiye ve Avrupa Birliği dışında, örneğin Amerika Birleşik Devletleri'nde işleyebilir.",
            "Kişisel veri satmayız. Kamu kurumlarıyla yalnızca kanun gerektirdiğinde veri paylaşırız.",
          ],
        },
        {
          heading: "Saklama ve silme",
          paragraphs: [
            "Uygulama verilerini saklayan bir sunucu işletmeyiz. Google, RevenueCat ve Vercel verileri kendi politikalarına göre saklar.",
            "E-postalarınızı talebinizin gerektirdiği süre boyunca, sonrasında yalnızca kanunun öngördüğü süreler kadar saklarız. RevenueCat'teki satın alma verilerinin veya bize gönderdiğiniz bir e-postanın silinmesi için aşağıdaki iletişim adresine yazın.",
          ],
        },
        {
          heading: "Haklarınız",
          paragraphs: [
            "Verinizin işlenip işlenmediğini öğrenebilir, erişim, düzeltme veya silme isteyebilir, verinin kimlere aktarıldığını öğrenebilir, yalnızca otomatik analizle aleyhinize çıkan bir sonuca itiraz edebilir ve hukuka aykırı işleme nedeniyle uğradığınız zararın giderilmesini isteyebilirsiniz (KVKK madde 11). GDPR size uygulanıyorsa işlemeye itiraz edebilir, işlemenin sınırlandırılmasını ve verinizin taşınmasını da isteyebilirsiniz.",
            "Aşağıdaki iletişim adresine yazın. En geç 30 gün içinde, ücretsiz yanıtlarız. Kişisel Verileri Koruma Kurulu'na veya ülkenizdeki veri koruma kurumuna şikâyette de bulunabilirsiniz.",
            "Bizde ad veya hesap bilgisi yoktur. Bir satın almaya ait veriyi bulmak için Google Play'deki sipariş numaranızı isteyebiliriz.",
          ],
        },
        {
          heading: "Çocuklar",
          paragraphs: [
            "Zivmo çocuklar için hazırlanmamıştır ve 13 yaşından küçük çocuklara yönelik değildir.",
          ],
        },
        {
          heading: "Güvenlik",
          paragraphs: [
            "Google (AdMob) ve RevenueCat'in işlediği veriler, resmi belgelerine göre aktarım sırasında şifrelenir.",
            "Fotoğraflarınız, videolarınız, müziğiniz ve ekranınızın görüntüsü yerel ağınızdan geçer. Bu yerel aktarımın şifreli olduğunu iddia etmeyiz. Yansıtmayı yalnızca güvendiğiniz bir Wi-Fi ağında kullanın.",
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
      intro: `Zivmo is an app by ${ENTITY} ("Argenext", "we"), ${LEGAL_ADDRESS}. By using the app you accept these terms. Rights that the law of your country gives you as a consumer stay as they are.`,
      updated: "2026-12-28",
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
            "On the plan screen you can choose to watch a video ad. It opens the locked features for the time that is written there. The number of these ads per day is limited; the screen says how many are left. Ads stay on during that time.",
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium removes the ads and opens the photo slideshow, playing several videos or songs in a row, and sound when you show the screen in a browser. It is sold through Google Play, using Google Play Billing and RevenueCat.",
            "The yearly and the weekly plan are subscriptions. They renew automatically until you cancel them in Google Play. The yearly plan can start with a 7-day free trial; if you cancel before it ends, you pay nothing. The lifetime plan, where it is offered, is paid once and does not renew.",
            "The price and the date of the first payment are shown before you buy.",
          ],
        },
        {
          heading: "Cancel, refund, withdraw",
          paragraphs: [
            "You can cancel a subscription at any time in Google Play. Premium then stays on until the end of the time you paid for. Uninstalling the app does not cancel the subscription.",
            "Google Play decides on requests for a refund under its own rules. You can also write to us.",
            "If the law where you live gives you a right of withdrawal, for example within 14 days in the European Union, you can use it in the app under Settings > How to > Cancel, refund, withdraw, or by e-mail to the contact address below. We confirm it by e-mail.",
          ],
          links: [
            { label: "Google Play: your subscriptions", href: GOOGLE_PLAY_SUBSCRIPTIONS },
            { label: "Google Play refund policies", href: GOOGLE_PLAY_REFUNDS },
            { label: "Zivmo help: cancel, refund, withdraw", href: "/zivmo/help#cancel" },
          ],
        },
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
      updated: "2026-12-28",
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
            "Plan ekranında isterseniz bir video reklam izleyebilirsiniz. Bu reklam, kilitli özellikleri orada yazan süre boyunca açar. Bu reklamların günlük sayısı sınırlıdır; kalan hakkınız ekranda yazar. O sürede reklamlar açık kalır.",
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium reklamları kaldırır; fotoğraf slayt gösterisini, birden fazla video veya şarkıyı sırayla oynatmayı ve ekranı tarayıcıda gösterirken sesi açar. Google Play üzerinden, Google Play Billing ve RevenueCat kullanılarak satılır.",
            "Yıllık ve haftalık plan aboneliktir. Google Play'de iptal edene kadar otomatik olarak yenilenir. Yıllık plan 7 günlük ücretsiz denemeyle başlayabilir; deneme bitmeden iptal ederseniz ödeme yapmazsınız. Ömür boyu plan, sunulduğu yerde, bir kez ödenir ve yenilenmez.",
            "Fiyat ve ilk ödemenin tarihi satın almadan önce gösterilir.",
          ],
        },
        {
          heading: "İptal, iade ve cayma",
          paragraphs: [
            "Aboneliğinizi Google Play'de istediğiniz zaman iptal edebilirsiniz. Premium, ödediğiniz sürenin sonuna kadar açık kalır. Uygulamayı kaldırmak aboneliği iptal etmez.",
            "İade taleplerine Google Play kendi kurallarına göre karar verir. Bize de yazabilirsiniz.",
            "Yaşadığınız ülkenin hukuku size cayma hakkı tanıyorsa, örneğin Avrupa Birliği'nde 14 gün içinde, bu hakkı uygulamada Ayarlar > Nasıl yapılır > İptal, iade ve cayma bölümünden veya aşağıdaki iletişim adresine e-posta göndererek kullanabilirsiniz. E-postayla onaylarız.",
          ],
          links: [
            { label: "Google Play: abonelikleriniz", href: GOOGLE_PLAY_SUBSCRIPTIONS },
            { label: "Google Play iade politikaları", href: GOOGLE_PLAY_REFUNDS },
            { label: "Zivmo yardım: iptal, iade ve cayma", href: "/zivmo/help/tr#cancel" },
          ],
        },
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
