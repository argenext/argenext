import type { LegalDoc, LegalKind } from "@/lib/legal";
import { familyLegal } from "@/data/family-legal";
import { LEGAL_ADDRESS, LEGAL_NAME, type Language } from "@/lib/site";

const ENTITY = LEGAL_NAME;
const UPDATED = "2026-12-31";
const { en, tr } = familyLegal;

/** Zivmo Remote, in Turkish "Zivmo Kumanda". */
export const zivmoRemoteLegal: Record<LegalKind, Record<Language, LegalDoc>> = {
  privacy: {
    en: {
      title: "Zivmo Remote Privacy Policy",
      description: "How the Zivmo Remote app handles your data.",
      intro: `Zivmo Remote is an app by ${ENTITY} ("Argenext", "we"), ${LEGAL_ADDRESS}. We are the data controller. This page says which data the app uses, why, who receives it and which rights you have (Article 10 of the Turkish Personal Data Protection Law No. 6698, KVKK, and Article 13 of the GDPR).`,
      updated: UPDATED,
      updatedLabel: "Last updated",
      contactLabel: "Contact",
      sections: [
        {
          heading: "In short",
          paragraphs: [
            "There is no account. The keys that you press go only to your TV, and no server of ours sees them.",
            "The free version shows ads from Google AdMob. Premium has no ads.",
            "Google, RevenueCat and our host Vercel receive the technical data described below. You can change your answer about ads at any time in Settings > Privacy options, when that entry is shown.",
          ],
        },
        {
          heading: "Your TV and your home network",
          paragraphs: [
            "To find your TV, the app asks the devices on your home network whether they are a TV. When none answers, it tries the addresses of your home network one after the other. It looks only for TVs. Nothing about your other devices is saved or sent to us.",
            "The keys that you press, the text that you type and the apps that you open go straight to your TV. What the TV does with them is described by the maker of the TV.",
            "If you use the search on YouTube or in the browser of the TV, or open a website with a shortcut, your TV opens that page itself. YouTube, Google or the website then receives your words or the visit from your TV, under its own privacy policy.",
            "On a TV with LG webOS the app also asks the TV which app is in front and whether a text field is open, so that it can show the keyboard at the right moment. The answer is not kept and not sent to us.",
          ],
        },
        {
          heading: "On your phone",
          paragraphs: [
            "The app saves on your phone: the TVs that you connected, their address in your home network, the hardware address that is needed to switch them on, the names that you give them, the key with which a TV recognises your phone, your shortcuts with their website addresses and drawings, and your settings. The widget on the home screen shows the name of your TV and up to three of your shortcuts. Android makes no backup of them. They are removed when you uninstall the app.",
          ],
        },
        {
          heading: "The photo of your remote",
          paragraphs: [
            "If you want, you can take or choose a photo of your own remote and use it as the keys. The buttons are found on your phone. The photo does not leave it, and it stays there until you remove it. The app has no camera permission of its own, because your phone's camera app takes the photo.",
          ],
        },
        {
          heading: "Motion control",
          paragraphs: [
            "Motion control reads the motion sensor of your phone only while your thumb is on the field. These readings are neither saved nor sent to us.",
          ],
        },
        en.ads,
        en.premium,
        en.settingsFile,
        en.iphonePrivacy("look for devices on your local network, and before it may use the camera or your photos"),
        en.sister("Zivmo Remote", "Zivmo"),
        en.basis("finding and controlling your TV, and checking your purchase"),
        en.recipients("ads, Google Play"),
        en.storage,
        en.rights,
        en.children("Zivmo Remote"),
        en.security(
          "Keys and text go to the TV through your local network. Some TVs, for example those with Roku, take them without encryption. Type passwords only on a Wi-Fi that you trust.",
        ),
      ],
    },
    tr: {
      title: "Zivmo Kumanda Gizlilik Politikası",
      description: "Zivmo Kumanda uygulamasının verilerinizi nasıl işlediği.",
      intro: `Zivmo Kumanda, ${ENTITY} ("Argenext", "biz"; ${LEGAL_ADDRESS}) tarafından sunulan bir uygulamadır. Veri sorumlusu biziz. Bu sayfa, uygulamanın hangi verileri neden kullandığını, kimlerin aldığını ve haklarınızı açıklar (6698 sayılı Kişisel Verilerin Korunması Kanunu, KVKK, madde 10 ve GDPR madde 13).`,
      updated: UPDATED,
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
      sections: [
        {
          heading: "Kısaca",
          paragraphs: [
            "Hesap yoktur. Bastığınız tuşlar yalnızca televizyonunuza gider; hiçbir sunucumuz bunları görmez.",
            "Ücretsiz sürüm Google AdMob reklamları gösterir. Premium'da reklam yoktur.",
            "Google, RevenueCat ve barındırma sağlayıcımız Vercel aşağıda anlatılan teknik verileri alır. Reklamlarla ilgili yanıtınızı, bu satır göründüğünde, Ayarlar > Gizlilik seçenekleri bölümünden istediğiniz zaman değiştirebilirsiniz.",
          ],
        },
        {
          heading: "Televizyonunuz ve ev ağınız",
          paragraphs: [
            "Uygulama televizyonunuzu bulmak için ev ağınızdaki cihazlara televizyon olup olmadıklarını sorar. Yanıt veren olmazsa ev ağınızdaki adresleri sırayla dener. Yalnızca televizyon arar. Diğer cihazlarınızla ilgili hiçbir bilgi kaydedilmez ve bize gönderilmez.",
            "Bastığınız tuşlar, yazdığınız metin ve açtığınız uygulamalar doğrudan televizyonunuza gider. Televizyonun bunları nasıl kullandığını televizyonun üreticisi açıklar.",
            "YouTube'da veya televizyonun tarayıcısında arama yaparsanız ya da kısayolla bir site açarsanız, o sayfayı televizyonunuz kendisi açar. YouTube, Google veya site, yazdığınız kelimeleri ya da ziyareti televizyonunuzdan, kendi gizlilik politikasına göre alır.",
            "LG webOS televizyonlarda uygulama, klavyeyi doğru anda gösterebilmek için televizyona hangi uygulamanın önde olduğunu ve bir yazı alanının açık olup olmadığını da sorar. Yanıt saklanmaz ve bize gönderilmez.",
          ],
        },
        {
          heading: "Telefonunuzda",
          paragraphs: [
            "Uygulama telefonunuza şunları kaydeder: bağladığınız televizyonlar, bunların ev ağınızdaki adresi, onları açmak için gereken donanım adresi, onlara verdiğiniz adlar, televizyonun telefonunuzu tanıdığı anahtar, kısayollarınız (site adresleri ve çizimleriyle) ve ayarlarınız. Ana ekrandaki widget, televizyonunuzun adını ve en çok üç kısayolunuzu gösterir. Android bunları yedeklemez. Uygulamayı kaldırdığınızda silinir.",
          ],
        },
        {
          heading: "Kumandanızın fotoğrafı",
          paragraphs: [
            "İsterseniz kendi kumandanızın fotoğrafını çekip veya seçip tuş olarak kullanabilirsiniz. Düğmeler telefonunuzda bulunur. Fotoğraf telefonunuzdan çıkmaz ve siz kaldırana kadar orada kalır. Fotoğrafı telefonunuzun kamera uygulaması çektiği için uygulamanın kendi kamera izni yoktur.",
          ],
        },
        {
          heading: "Hareketle yönetim",
          paragraphs: [
            "Hareketle yönetim, telefonunuzun hareket sensörünü yalnızca parmağınız alandayken okur. Bu ölçümler kaydedilmez ve bize gönderilmez.",
          ],
        },
        tr.ads,
        tr.premium,
        tr.settingsFile,
        tr.iphonePrivacy("yerel ağınızdaki cihazları aramadan, kamerayı veya fotoğraflarınızı kullanmadan"),
        tr.sister("Zivmo Kumanda", "Zivmo"),
        tr.basis("televizyonunuzu bulmak ve yönetmek, satın almanızı kontrol etmek"),
        tr.recipients("reklam, Google Play"),
        tr.storage,
        tr.rights,
        tr.children("Zivmo Kumanda"),
        tr.security(
          "Tuşlar ve metin televizyona yerel ağınız üzerinden gider. Bazı televizyonlar, örneğin Roku olanlar, bunları şifresiz alır. Şifrelerinizi yalnızca güvendiğiniz bir Wi-Fi ağında yazın.",
        ),
      ],
    },
  },
  terms: {
    en: {
      title: "Zivmo Remote Terms of Use",
      description: "The terms for using the Zivmo Remote app.",
      intro: `Zivmo Remote is an app by ${ENTITY} ("Argenext", "we"), ${LEGAL_ADDRESS}. By using the app you accept these terms. Rights that the law of your country gives you as a consumer stay as they are.`,
      updated: UPDATED,
      updatedLabel: "Last updated",
      contactLabel: "Contact",
      sections: [
        {
          heading: "The app",
          paragraphs: [
            "Zivmo Remote needs no account. It makes your phone a remote for TVs with LG webOS, Samsung Tizen, Google TV or Roku, over your home network.",
            "It is not an official app of a TV maker. The names of brands belong to their owners and only say which TVs the app works with.",
          ],
        },
        {
          heading: "Free version",
          paragraphs: [
            "The remote is free and not limited: all keys, the touchpad, numbers, typing, the apps of the TV and one shortcut. The free version shows ads (Google AdMob) and, where the law asks for it, a consent form (Google UMP).",
            en.voluntaryAd,
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium removes the ads and opens motion control, the photo of your own remote as the keys, changing between several TVs with one tap, any number of shortcuts, and the remote as a widget on the home screen. It is sold through Google Play, using Google Play Billing and RevenueCat.",
            ...en.plans,
          ],
        },
        { ...en.cancel, links: [...(en.cancel.links ?? []), { label: "Zivmo Remote help: cancel, refund, withdraw", href: "/zivmo-remote/help#cancel" }] },
        en.iphoneTerms,
        en.consumers,
        {
          heading: "Your TV",
          paragraphs: [
            "Use the app only with TVs that you are allowed to control. Not every model works, and not every key works on every TV. The maker of a TV can change or close the way in for other apps.",
          ],
        },
        {
          heading: "Your data",
          paragraphs: [
            "How the app handles data is described in the Zivmo Remote Privacy Policy.",
          ],
          links: [
            { label: "Zivmo Remote Privacy Policy", href: "/zivmo-remote/privacy" },
          ],
        },
      ],
    },
    tr: {
      title: "Zivmo Kumanda Kullanım Koşulları",
      description: "Zivmo Kumanda uygulamasını kullanma koşulları.",
      intro: `Zivmo Kumanda, ${ENTITY} ("Argenext", "biz"; ${LEGAL_ADDRESS}) tarafından sunulan bir uygulamadır. Uygulamayı kullanarak bu koşulları kabul edersiniz. Ülkenizin hukukunun tüketici olarak size tanıdığı haklar saklıdır.`,
      updated: UPDATED,
      updatedLabel: "Son güncelleme",
      contactLabel: "İletişim",
      sections: [
        {
          heading: "Uygulama",
          paragraphs: [
            "Zivmo Kumanda hesap gerektirmez. Telefonunuzu ev ağınız üzerinden LG webOS, Samsung Tizen, Google TV veya Roku yazılımlı televizyonların kumandası yapar.",
            "Bir televizyon üreticisinin resmi uygulaması değildir. Marka adları sahiplerine aittir ve yalnızca uygulamanın hangi televizyonlarla çalıştığını belirtir.",
          ],
        },
        {
          heading: "Ücretsiz sürüm",
          paragraphs: [
            "Kumanda ücretsizdir ve sınırı yoktur: bütün tuşlar, dokunmatik alan, rakamlar, yazı yazma, televizyonun uygulamaları ve bir kısayol. Ücretsiz sürüm reklam (Google AdMob) ve hukukun istediği yerlerde onay formu (Google UMP) gösterir.",
            tr.voluntaryAd,
          ],
        },
        {
          heading: "Premium",
          paragraphs: [
            "Premium reklamları kaldırır; hareketle yönetimi, kendi kumandanızın fotoğrafını tuş olarak kullanmayı, televizyonlar arasında tek dokunuşla geçişi, sınırsız kısayolu ve ana ekran widget'ını açar. Google Play üzerinden, Google Play Billing ve RevenueCat kullanılarak satılır.",
            ...tr.plans,
          ],
        },
        { ...tr.cancel, links: [...(tr.cancel.links ?? []), { label: "Zivmo Kumanda yardım: iptal, iade ve cayma", href: "/zivmo-remote/help/tr#cancel" }] },
        tr.iphoneTerms,
        tr.consumers,
        {
          heading: "Televizyonunuz",
          paragraphs: [
            "Uygulamayı yalnızca yönetmeye izniniz olan televizyonlarla kullanın. Her model çalışmayabilir; her tuş her televizyonda çalışmaz. Televizyonun üreticisi diğer uygulamaların erişimini değiştirebilir veya kapatabilir.",
          ],
        },
        {
          heading: "Verileriniz",
          paragraphs: [
            "Uygulamanın verileri nasıl işlediği Zivmo Kumanda Gizlilik Politikası'nda açıklanmıştır.",
          ],
          links: [
            { label: "Zivmo Kumanda Gizlilik Politikası", href: "/zivmo-remote/privacy/tr" },
          ],
        },
      ],
    },
  },
};
