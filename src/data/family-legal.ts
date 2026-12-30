import type { LegalSection } from "@/lib/legal";
import type { Language } from "@/lib/site";

const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const REVENUECAT_PRIVACY = "https://www.revenuecat.com/privacy/";
const ADMOB_DATA_DISCLOSURE = "https://developers.google.com/admob/android/privacy/play-data-disclosure";
const REVENUECAT_SECURITY = "https://www.revenuecat.com/security-and-compliance";
const REVENUECAT_DATA_SAFETY =
  "https://www.revenuecat.com/docs/platform-resources/google-platform-resources/google-plays-data-safety";
const GOOGLE_PLAY_REFUNDS = "https://support.google.com/googleplay/answer/2479637";
const GOOGLE_PLAY_SUBSCRIPTIONS = "https://play.google.com/store/account/subscriptions";
const VERCEL_PRIVACY = "https://vercel.com/legal/privacy-notice";
const APPLE_PRIVACY = "https://www.apple.com/legal/privacy/";
const APPLE_SUBSCRIPTIONS = "https://apps.apple.com/account/subscriptions";
const APPLE_REFUNDS = "https://reportaproblem.apple.com";
const APPLE_LICENCE = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

/** Sections that the apps of the Zivmo family have in the same words: a change here changes both apps. */
type FamilyLegal = {
  /** What a voluntary ad gives, for the terms. */
  voluntaryAd: string;
  /** How the plans renew and where the price is shown, for the terms. */
  plans: string[];
  ads: LegalSection;
  premium: LegalSection;
  settingsFile: LegalSection;
  sister: (app: string, other: string) => LegalSection;
  basis: (service: string) => LegalSection;
  recipients: (google: string) => LegalSection;
  storage: LegalSection;
  rights: LegalSection;
  children: (app: string) => LegalSection;
  security: (local: string) => LegalSection;
  cancel: LegalSection;
  consumers: LegalSection;
  /** The App Store version: planned. `access` is what iOS asks for in this app. */
  iphonePrivacy: (access: string) => LegalSection;
  iphoneTerms: LegalSection;
};

export const familyLegal: Record<Language, FamilyLegal> = {
  en: {
    voluntaryAd:
      "On the plan screen you can choose to watch a video ad. It opens the locked features for the time that is written there. The number of these ads per day is limited; the screen says how many are left. Ads stay on during that time.",
    plans: [
      "The yearly and the weekly plan are subscriptions. They renew automatically until you cancel them in Google Play. The yearly plan can start with a 7-day free trial; if you cancel before it ends, you pay nothing. The lifetime plan, where it is offered, is paid once and does not renew.",
      "The price and the date of the first payment are shown before you buy.",
    ],
    ads: {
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
    premium: {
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
    settingsFile: {
      heading: "Settings file",
      paragraphs: [
        "At most once a day, the app reads a small file from argenext.com. It says whether a part of the app has to be switched off, for example because it fails on some TVs, and which of our own apps are in the store. The request carries no ID and nothing about you. Our host Vercel sees your IP address and technical data, as with any visit to a website.",
      ],
      links: [
        { label: "Vercel privacy notice", href: VERCEL_PRIVACY },
      ],
    },
    sister: (app, other) => ({
      heading: "Our other app",
      paragraphs: [
        `If ${other} is on the same phone, ${app} shows a button that opens it with your TV. For this, ${app} asks Android whether ${other} is installed, and hands over the address of the TV in your home network when you tap the button. Neither leaves your phone.`,
      ],
    }),
    basis: (service) => ({
      heading: "Why we process data, and the legal basis",
      paragraphs: [
        `To give you what you ask for: ${service}. Basis: performance of a contract (KVKK Article 5/2-c, GDPR Article 6/1-b).`,
        "To show personalised ads. Basis: your consent (KVKK Article 5/1, GDPR Article 6/1-a). You can take it back at any time; this does not change what happened before.",
        "To show ads that are not personalised, to measure them and to prevent fraud, and to switch off a part of the app that fails. Basis: our legitimate interest in paying for the free version and keeping the app working (KVKK Article 5/2-f, GDPR Article 6/1-f).",
        "To answer your e-mails, requests and withdrawals, and to keep the records that the law asks for. Basis: legal obligation and contract (KVKK Article 5/2-ç and 5/2-c, GDPR Article 6/1-c and 6/1-b).",
      ],
    }),
    recipients: (google) => ({
      heading: "Who receives data, and where",
      paragraphs: [
        `Google (${google}), RevenueCat (purchases) and Vercel (hosting of the settings file) receive the data described above. They can process it outside Türkiye and outside the European Union, for example in the United States.`,
        "We do not sell personal data. We share data with public authorities only when the law requires it.",
      ],
    }),
    storage: {
      heading: "Storage and deletion",
      paragraphs: [
        "We run no server that stores app data. Google, RevenueCat and Vercel keep data under their own policies.",
        "We keep your e-mails for as long as your request needs, and afterwards only for the periods the law requires. To delete purchase data at RevenueCat or an e-mail you sent us, write to the contact address below.",
      ],
    },
    rights: {
      heading: "Your rights",
      paragraphs: [
        "You can ask whether we process your data, request access, correction or deletion, learn who received the data, object to a result that arises solely from automated analysis, and claim compensation for damage caused by unlawful processing (KVKK Article 11). If the GDPR applies to you, you can also object to processing, and ask for restriction and portability.",
        "Write to the contact address below. We answer within 30 days at the latest, free of charge. You can also complain to the Personal Data Protection Authority in Türkiye (KVKK) or to the supervisory authority of your country.",
        "We have no names or accounts. To find data about a purchase we may ask for the order number from Google Play.",
      ],
    },
    children: (app) => ({
      heading: "Children",
      paragraphs: [
        `${app} is not made for children, and it is not directed at children under 13.`,
      ],
    }),
    security: (local) => ({
      heading: "Security",
      paragraphs: [
        "Data that Google (AdMob) and RevenueCat process is encrypted in transit, according to their official documents.",
        local,
      ],
      links: [
        { label: "Google AdMob: data collected by the Google Mobile Ads SDK", href: ADMOB_DATA_DISCLOSURE },
        { label: "RevenueCat: security and compliance", href: REVENUECAT_SECURITY },
        { label: "RevenueCat: Google Play data safety", href: REVENUECAT_DATA_SAFETY },
      ],
    }),
    cancel: {
      heading: "Cancel, refund, withdraw",
      paragraphs: [
        "You can cancel a subscription at any time in Google Play. Premium then stays on until the end of the time you paid for. Uninstalling the app does not cancel the subscription.",
        "Google Play decides on requests for a refund under its own rules. You can also write to us.",
        "If the law where you live gives you a right of withdrawal, for example within 14 days in the European Union, you can use it in the app under Settings > How to > Cancel, refund, withdraw, or by e-mail to the contact address below. We confirm it by e-mail.",
      ],
      links: [
        { label: "Google Play: your subscriptions", href: GOOGLE_PLAY_SUBSCRIPTIONS },
        { label: "Google Play refund policies", href: GOOGLE_PLAY_REFUNDS },
      ],
    },
    consumers: {
      heading: "Consumers in Türkiye",
      paragraphs: [
        "If you live in Türkiye and bought as a consumer, you can take a complaint to a consumer arbitration committee (Tüketici Hakem Heyeti). Before a case at a consumer court you have, as a rule, to apply for mediation first.",
      ],
    },
    iphonePrivacy: (access) => ({
      heading: "On iPhone",
      paragraphs: [
        "An iPhone version is planned and not out yet. This policy will apply to it too. Where it names Google Play, the App Store takes its place: Apple handles the payment and processes data under its own privacy policy.",
        `iOS asks you before the app may ${access}. The app gets the advertising identifier of the iPhone only if you agree when iOS asks about tracking. You can change these answers in the iOS settings at any time.`,
      ],
      links: [
        { label: "Apple Privacy Policy", href: APPLE_PRIVACY },
      ],
    }),
    iphoneTerms: {
      heading: "On iPhone",
      paragraphs: [
        "An iPhone version is planned and not out yet. These terms will apply to it too. It will be sold through the App Store: there you cancel a subscription in the settings of your Apple Account, and Apple decides on requests for a refund. Apple's standard licence agreement for apps applies in addition.",
      ],
      links: [
        { label: "App Store: your subscriptions", href: APPLE_SUBSCRIPTIONS },
        { label: "Apple: request a refund", href: APPLE_REFUNDS },
        { label: "Apple: standard licence agreement", href: APPLE_LICENCE },
      ],
    },
  },
  tr: {
    voluntaryAd:
      "Plan ekranında isterseniz bir video reklam izleyebilirsiniz. Bu reklam, kilitli özellikleri orada yazan süre boyunca açar. Bu reklamların günlük sayısı sınırlıdır; kalan hakkınız ekranda yazar. O sürede reklamlar açık kalır.",
    plans: [
      "Yıllık ve haftalık plan aboneliktir. Google Play'de iptal edene kadar otomatik olarak yenilenir. Yıllık plan 7 günlük ücretsiz denemeyle başlayabilir; deneme bitmeden iptal ederseniz ödeme yapmazsınız. Ömür boyu plan, sunulduğu yerde, bir kez ödenir ve yenilenmez.",
      "Fiyat ve ilk ödemenin tarihi satın almadan önce gösterilir.",
    ],
    ads: {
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
    premium: {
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
    settingsFile: {
      heading: "Ayar dosyası",
      paragraphs: [
        "Uygulama günde en çok bir kez argenext.com'dan küçük bir dosya okur. Bu dosya, örneğin bazı televizyonlarda hata veren bir bölümün kapatılması gerekip gerekmediğini ve hangi uygulamalarımızın mağazada olduğunu söyler. İstek hiçbir kimlik ve sizinle ilgili hiçbir bilgi taşımaz. Barındırma sağlayıcımız Vercel, her web sitesi ziyaretinde olduğu gibi IP adresinizi ve teknik verileri görür.",
      ],
      links: [
        { label: "Vercel gizlilik bildirimi (İngilizce)", href: VERCEL_PRIVACY },
      ],
    },
    sister: (app, other) => ({
      heading: "Diğer uygulamamız",
      paragraphs: [
        `${other} aynı telefonda yüklüyse ${app}, onu televizyonunuzla açan bir düğme gösterir. ${app} bunun için Android'e ${other} uygulamasının yüklü olup olmadığını sorar ve düğmeye dokunduğunuzda televizyonun ev ağınızdaki adresini iletir. İkisi de telefonunuzdan çıkmaz.`,
      ],
    }),
    basis: (service) => ({
      heading: "Verileri neden işliyoruz ve hukuki sebep",
      paragraphs: [
        `İstediğiniz hizmeti vermek için: ${service}. Hukuki sebep: sözleşmenin ifası (KVKK madde 5/2-c, GDPR madde 6/1-b).`,
        "Kişiselleştirilmiş reklam göstermek için. Hukuki sebep: açık rızanız (KVKK madde 5/1, GDPR madde 6/1-a). Rızanızı istediğiniz zaman geri alabilirsiniz; bu, öncesini etkilemez.",
        "Kişiselleştirilmemiş reklam göstermek, reklamları ölçmek, dolandırıcılığı önlemek ve hata veren bir bölümü kapatmak için. Hukuki sebep: ücretsiz sürümün masrafını karşılamak ve uygulamayı çalışır tutmaktaki meşru menfaatimiz (KVKK madde 5/2-f, GDPR madde 6/1-f).",
        "E-postalarınızı, başvurularınızı ve cayma bildirimlerinizi yanıtlamak ve kanunun istediği kayıtları tutmak için. Hukuki sebep: hukuki yükümlülük ve sözleşme (KVKK madde 5/2-ç ve 5/2-c, GDPR madde 6/1-c ve 6/1-b).",
      ],
    }),
    recipients: (google) => ({
      heading: "Verileri kimler, nerede alıyor",
      paragraphs: [
        `Yukarıda anlatılan verileri Google (${google}), RevenueCat (satın alma) ve Vercel (ayar dosyasının barındırılması) alır. Bu şirketler verileri Türkiye ve Avrupa Birliği dışında, örneğin Amerika Birleşik Devletleri'nde işleyebilir.`,
        "Kişisel veri satmayız. Kamu kurumlarıyla yalnızca kanun gerektirdiğinde veri paylaşırız.",
      ],
    }),
    storage: {
      heading: "Saklama ve silme",
      paragraphs: [
        "Uygulama verilerini saklayan bir sunucu işletmeyiz. Google, RevenueCat ve Vercel verileri kendi politikalarına göre saklar.",
        "E-postalarınızı talebinizin gerektirdiği süre boyunca, sonrasında yalnızca kanunun öngördüğü süreler kadar saklarız. RevenueCat'teki satın alma verilerinin veya bize gönderdiğiniz bir e-postanın silinmesi için aşağıdaki iletişim adresine yazın.",
      ],
    },
    rights: {
      heading: "Haklarınız",
      paragraphs: [
        "Verinizin işlenip işlenmediğini öğrenebilir, erişim, düzeltme veya silme isteyebilir, verinin kimlere aktarıldığını öğrenebilir, yalnızca otomatik analizle aleyhinize çıkan bir sonuca itiraz edebilir ve hukuka aykırı işleme nedeniyle uğradığınız zararın giderilmesini isteyebilirsiniz (KVKK madde 11). GDPR size uygulanıyorsa işlemeye itiraz edebilir, işlemenin sınırlandırılmasını ve verinizin taşınmasını da isteyebilirsiniz.",
        "Aşağıdaki iletişim adresine yazın. En geç 30 gün içinde, ücretsiz yanıtlarız. Kişisel Verileri Koruma Kurulu'na veya ülkenizdeki veri koruma kurumuna şikâyette de bulunabilirsiniz.",
        "Bizde ad veya hesap bilgisi yoktur. Bir satın almaya ait veriyi bulmak için Google Play'deki sipariş numaranızı isteyebiliriz.",
      ],
    },
    children: (app) => ({
      heading: "Çocuklar",
      paragraphs: [
        `${app} çocuklar için hazırlanmamıştır ve 13 yaşından küçük çocuklara yönelik değildir.`,
      ],
    }),
    security: (local) => ({
      heading: "Güvenlik",
      paragraphs: [
        "Google (AdMob) ve RevenueCat'in işlediği veriler, resmi belgelerine göre aktarım sırasında şifrelenir.",
        local,
      ],
      links: [
        { label: "Google AdMob: Google Mobile Ads SDK'nın topladığı veriler (İngilizce)", href: ADMOB_DATA_DISCLOSURE },
        { label: "RevenueCat: güvenlik ve uyumluluk (İngilizce)", href: REVENUECAT_SECURITY },
        { label: "RevenueCat: Google Play veri güvenliği (İngilizce)", href: REVENUECAT_DATA_SAFETY },
      ],
    }),
    cancel: {
      heading: "İptal, iade ve cayma",
      paragraphs: [
        "Aboneliğinizi Google Play'de istediğiniz zaman iptal edebilirsiniz. Premium, ödediğiniz sürenin sonuna kadar açık kalır. Uygulamayı kaldırmak aboneliği iptal etmez.",
        "İade taleplerine Google Play kendi kurallarına göre karar verir. Bize de yazabilirsiniz.",
        "Yaşadığınız ülkenin hukuku size cayma hakkı tanıyorsa, örneğin Avrupa Birliği'nde 14 gün içinde, bu hakkı uygulamada Ayarlar > Nasıl yapılır > İptal, iade ve cayma bölümünden veya aşağıdaki iletişim adresine e-posta göndererek kullanabilirsiniz. E-postayla onaylarız.",
      ],
      links: [
        { label: "Google Play: abonelikleriniz", href: GOOGLE_PLAY_SUBSCRIPTIONS },
        { label: "Google Play iade politikaları", href: GOOGLE_PLAY_REFUNDS },
      ],
    },
    consumers: {
      heading: "Türkiye'deki tüketiciler",
      paragraphs: [
        "Türkiye'de yaşıyorsanız ve tüketici olarak satın aldıysanız şikâyetinizi tüketici hakem heyetine taşıyabilirsiniz. Tüketici mahkemesinde dava açmadan önce, kural olarak, arabulucuya başvurmanız gerekir.",
      ],
    },
    iphonePrivacy: (access) => ({
      heading: "iPhone'da",
      paragraphs: [
        "Bir iPhone sürümü planlanıyor, henüz yayında değil. Bu politika onun için de geçerli olacak. Google Play'in geçtiği yerlerde App Store geçerlidir: ödemeyi Apple alır ve verileri kendi gizlilik politikası kapsamında işler.",
        `iOS, uygulama ${access} önce size sorar. Uygulama iPhone'un reklam tanımlayıcısını yalnızca iOS izleme için sorduğunda kabul ederseniz alır. Bu yanıtları iOS ayarlarından istediğiniz zaman değiştirebilirsiniz.`,
      ],
      links: [
        { label: "Apple Gizlilik Politikası (İngilizce)", href: APPLE_PRIVACY },
      ],
    }),
    iphoneTerms: {
      heading: "iPhone'da",
      paragraphs: [
        "Bir iPhone sürümü planlanıyor, henüz yayında değil. Bu koşullar onun için de geçerli olacak. App Store üzerinden satılacak: aboneliğinizi Apple hesabınızın ayarlarından iptal edersiniz, iade taleplerine Apple karar verir. Apple'ın uygulamalar için standart lisans sözleşmesi de ayrıca uygulanır.",
      ],
      links: [
        { label: "App Store: abonelikleriniz", href: APPLE_SUBSCRIPTIONS },
        { label: "Apple: iade isteme", href: APPLE_REFUNDS },
        { label: "Apple: standart lisans sözleşmesi (İngilizce)", href: APPLE_LICENCE },
      ],
    },
  },
};
