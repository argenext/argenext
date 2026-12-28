import type { LegalDoc } from "@/lib/legal";
import { CONTACT_EMAIL, LEGAL_ADDRESS, LEGAL_NAME, type Language } from "@/lib/site";

const VERCEL_PRIVACY = "https://vercel.com/legal/privacy-notice";
const VERCEL_ANALYTICS = "https://vercel.com/docs/analytics/privacy-policy";
const VERCEL_SPEED = "https://vercel.com/docs/speed-insights/privacy-policy";

export const sitePrivacy: Record<Language, LegalDoc> = {
  en: {
    title: "Privacy notice",
    description: "How argenext.com handles personal data.",
    intro: `This notice covers argenext.com and the e-mails you send to us. The data controller is ${LEGAL_NAME} ("Argenext", "we"), ${LEGAL_ADDRESS}. Each of our applications has its own privacy policy.`,
    updatedLabel: "Last updated",
    contactLabel: "Contact",
    sections: [
      {
        heading: "Visiting the site",
        paragraphs: [
          "The site has no forms, accounts or advertising, and we do not set cookies.",
          "Our hosting provider Vercel processes technical data such as your IP address and browser details in order to deliver the pages and keep the service running.",
          "We use Vercel Web Analytics and Speed Insights to see which pages are visited and how fast they load. They record the page address, the referring page, approximate location, and the type of device, operating system and browser. They do not use third-party cookies. A visit is recognised by a value derived from the request, which is discarded after 24 hours.",
        ],
        links: [
          { label: "Vercel privacy notice", href: VERCEL_PRIVACY },
          { label: "Vercel Web Analytics: privacy", href: VERCEL_ANALYTICS },
          { label: "Vercel Speed Insights: privacy", href: VERCEL_SPEED },
        ],
      },
      {
        heading: "Writing to us",
        paragraphs: [
          "If you e-mail us, we process your name, e-mail address and the content of your message in order to answer you and to prepare a meeting or an offer. Please do not send sensitive personal data.",
        ],
      },
      {
        heading: "Legal basis",
        paragraphs: [
          "We process your message to take steps at your request before a contract, and technical and measurement data on the basis of our legitimate interest in running and improving the site (Turkish Personal Data Protection Law No. 6698, Article 5/2, and GDPR Article 6/1).",
        ],
      },
      {
        heading: "Who receives data",
        paragraphs: [
          "We do not sell personal data. Our hosting and e-mail providers process data on our behalf and may do so outside Türkiye. We share data with public authorities only when the law requires it.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "We keep correspondence for as long as your request and any resulting work continue, and afterwards for the periods the law requires.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask whether we process your data, request access, correction or deletion, learn who received the data, object to a result that arises solely from automated analysis, and claim compensation for damage caused by unlawful processing. If the GDPR applies to you, you can also ask for restriction and portability and complain to your supervisory authority.",
          `Write to ${CONTACT_EMAIL}. We answer within 30 days at the latest. In Türkiye you can also complain to the Personal Data Protection Authority (KVKK).`,
        ],
      },
    ],
  },
  tr: {
    title: "Gizlilik ve KVKK aydınlatma metni",
    description: "argenext.com'un kişisel verileri nasıl işlediği.",
    intro: `Bu metin argenext.com'u ve bize gönderdiğiniz e-postaları kapsar. Veri sorumlusu ${LEGAL_NAME}'dir ("Argenext", "biz"), ${LEGAL_ADDRESS}. Uygulamalarımızın her birinin kendi gizlilik politikası vardır.`,
    updatedLabel: "Son güncelleme",
    contactLabel: "İletişim",
    sections: [
      {
        heading: "Siteyi ziyaret ettiğinizde",
        paragraphs: [
          "Sitede form, üyelik ve reklam yoktur; çerez yerleştirmeyiz.",
          "Barındırma hizmeti aldığımız Vercel, sayfaları iletmek ve hizmeti çalışır tutmak için IP adresi ve tarayıcı bilgisi gibi teknik verileri işler.",
          "Hangi sayfaların ziyaret edildiğini ve ne hızda açıldığını görmek için Vercel Web Analytics ve Speed Insights kullanırız. Bu araçlar sayfa adresini, gelinen sayfayı, yaklaşık konumu, cihaz türünü, işletim sistemini ve tarayıcıyı kaydeder. Üçüncü taraf çerezi kullanmazlar. Ziyaret, istekten türetilen ve 24 saat sonra silinen bir değerle ayırt edilir.",
        ],
        links: [
          { label: "Vercel gizlilik bildirimi", href: VERCEL_PRIVACY },
          { label: "Vercel Web Analytics: gizlilik", href: VERCEL_ANALYTICS },
          { label: "Vercel Speed Insights: gizlilik", href: VERCEL_SPEED },
        ],
      },
      {
        heading: "Bize yazdığınızda",
        paragraphs: [
          "Bize e-posta gönderirseniz adınızı, e-posta adresinizi ve mesajınızın içeriğini size yanıt vermek, görüşme veya teklif hazırlamak için işleriz. Lütfen özel nitelikli kişisel veri göndermeyin.",
        ],
      },
      {
        heading: "Toplama yöntemi ve hukuki sebep",
        paragraphs: [
          "Veriler elektronik ortamda, siteyi ziyaretiniz ve e-postanız aracılığıyla toplanır. Mesajınızı bir sözleşmenin kurulmasıyla doğrudan ilgili olduğu için, teknik ve ölçüm verilerini siteyi çalıştırma ve iyileştirme yönündeki meşru menfaatimiz için işleriz (6698 sayılı Kanun, madde 5/2).",
        ],
      },
      {
        heading: "Aktarım",
        paragraphs: [
          "Kişisel verileri satmayız. Barındırma ve e-posta hizmeti aldığımız firmalar verileri bizim adımıza işler; bu işleme yurt dışında yapılabilir. Resmî kurumlarla yalnızca kanun gerektirdiğinde paylaşırız.",
        ],
      },
      {
        heading: "Saklama süresi",
        paragraphs: [
          "Yazışmaları talebiniz ve buna bağlı iş sürdüğü sürece, ardından mevzuatın öngördüğü süre boyunca saklarız.",
        ],
      },
      {
        heading: "Haklarınız",
        paragraphs: [
          "Kanunun 11. maddesine göre verinizin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, işlenme amacını ve kimlere aktarıldığını öğrenebilir, düzeltilmesini, silinmesini ve bunun aktarılan kişilere bildirilmesini isteyebilirsiniz. Yalnızca otomatik analizle aleyhinize çıkan sonuca itiraz edebilir, hukuka aykırı işleme nedeniyle uğradığınız zararın giderilmesini talep edebilirsiniz.",
          `Başvurunuzu ${CONTACT_EMAIL} adresine yazın. En geç 30 gün içinde yanıtlarız. Kişisel Verileri Koruma Kurulu'na şikâyet hakkınız saklıdır.`,
        ],
      },
    ],
  },
};
