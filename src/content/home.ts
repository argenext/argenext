import type { Language } from "@/lib/site";

export type Area = { name: string; text: string; screen: string };
type Item = { name: string; text: string };
type Engagement = Item & { output: string };

export type HomeContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  cta: string;
  mailSubject: string;
  areasLabel: string;
  sampleNote: string;
  /** Same order as the screens and the colours in home.module.css. */
  areas: [Area, Area, Area, Area, Area];
  ids: { services: string; consulting: string; products: string; contact: string };
  services: { title: string; items: Item[] };
  consulting: { title: string; intro: string; items: Engagement[] };
  method: { title: string; steps: Item[] };
  company: { title: string; paragraphs: [string, string] };
  products: { title: string; intro: string; all: string };
  contact: {
    title: string;
    text: string;
    details: string;
    legalName: string;
    address: string;
    chamber: string;
    chamberName: string;
  };
};

export const home: Record<Language, HomeContent> = {
  en: {
    metaTitle: "Argenext | Business software engineering and IT consulting",
    metaDescription:
      "Argenext builds custom web and mobile applications, connects business systems and advises organizations on software investments. Based in Istanbul.",
    title: "Business software engineering and IT consulting",
    lead: "Argenext builds custom web and mobile applications for organizations and connects the systems they already use. We also advise on software investments and on projects in progress.",
    cta: "Request a meeting",
    mailSubject: "Meeting request",
    areasLabel: "Areas of work",
    sampleNote: "Sample screen with fictional data.",
    areas: [
      {
        name: "Business software",
        text: "Web applications built around your request, approval, quotation and reporting processes.",
        screen: "Sample screen: list of purchase requests with their approval status",
      },
      {
        name: "Mobile applications",
        text: "Apps for field teams and customers that work with your existing systems.",
        screen: "Sample screen: daily visit plan of a field team and the matching phone app",
      },
      {
        name: "Systems integration",
        text: "Traceable data flow between ERP, CRM, accounting and e-commerce systems.",
        screen: "Sample screen: data transfer between four systems and its activity log",
      },
      {
        name: "AI solutions",
        text: "Automated document reading and classification. Your staff give the final approval.",
        screen: "Sample screen: details read from an invoice, waiting for approval",
      },
      {
        name: "IT consulting",
        text: "Assessment of the current situation, then product and technology selection before you invest.",
        screen: "Sample screen: assessment report with a roadmap",
      },
    ],
    ids: { services: "services", consulting: "consulting", products: "products", contact: "contact" },
    services: {
      title: "Services",
      items: [
        {
          name: "Business software development",
          text: "Work that runs on spreadsheets and e-mail moves into one application with user permissions and an activity history.",
        },
        {
          name: "Mobile application development",
          text: "Android and iOS versions are developed from one codebase. Interface design and the store release are part of the scope.",
        },
        {
          name: "Systems integration",
          text: "Orders, accounts and invoices move between systems automatically. Transfers that do not complete are listed with the reason.",
        },
        {
          name: "SaaS product development",
          text: "Subscription software is planned together with its accounts, payments and customer management.",
        },
        {
          name: "AI solutions",
          text: "Information in invoices, forms and contracts is read and prepared as a draft record. An employee of the organization gives the final approval.",
        },
      ],
    },
    consulting: {
      title: "IT consulting",
      intro: "Work with a defined scope, available before a software investment or while a project is running. Each engagement ends with a written result.",
      items: [
        {
          name: "Software assessment",
          text: "Code structure, technical debt and maintenance cost are reviewed.",
          output: "Report of findings and priorities",
        },
        {
          name: "Process analysis",
          text: "Work done by hand or in spreadsheets is mapped, and the parts suited to software are identified.",
          output: "Process map and scope document",
        },
        {
          name: "Product and technology selection",
          text: "Off-the-shelf products and custom development are compared on cost and fit.",
          output: "Recommendation report with reasons",
        },
        {
          name: "Specification and bid review",
          text: "Technical specifications are prepared for software purchases, and bids are reviewed against the same criteria.",
          output: "Specification and comparison table",
        },
        {
          name: "Project management consulting",
          text: "Scope, schedule and deliveries of a software vendor's project are followed on behalf of the organization.",
          output: "Periodic status report",
        },
      ],
    },
    method: {
      title: "How we work",
      steps: [
        { name: "Discovery", text: "Goals, current systems and constraints become clear in the first meetings." },
        { name: "Planning", text: "Scope, schedule, budget and acceptance criteria are approved in writing." },
        { name: "Development", text: "Working interim versions are reviewed together. Code goes through tests and review." },
        { name: "Release and support", text: "The transition and user training are planned, and the scope of maintenance is set in writing." },
      ],
    },
    company: {
      title: "An engineering team with a background in business software",
      paragraphs: [
        "The Argenext team is made up of engineers who have worked on ERP, field applications, systems integration, web and mobile development. Our projects mainly use .NET, Flutter and Next.js.",
        "AI tools speed up analysis, development and testing. Engineers make the architecture decisions and approve each release.",
      ],
    },
    products: {
      title: "Products",
      intro: "Alongside its services, Argenext develops its own applications.",
      all: "All products",
    },
    contact: {
      title: "Project and consulting inquiries",
      text: "A short note about your needs and the systems you use is enough. We go through the scope together in the first meeting.",
      details: "Contact and company details",
      legalName: "Registered name",
      address: "Registered address",
      chamber: "Professional chamber",
      chamberName: "Istanbul Chamber of Commerce",
    },
  },
  tr: {
    metaTitle: "Argenext | Kurumsal yazılım mühendisliği ve bilişim danışmanlığı",
    metaDescription:
      "Argenext, kurumlara özel web ve mobil uygulamalar geliştirir, iş sistemlerini birbirine bağlar ve yazılım yatırımlarında danışmanlık verir. İstanbul merkezlidir.",
    title: "Kurumsal yazılım mühendisliği ve bilişim danışmanlığı",
    lead: "Argenext, kurumlara özel web ve mobil uygulamalar geliştirir, kullanılan sistemleri birbirine bağlar. Yazılım yatırımlarında ve süren projelerde danışmanlık verir.",
    cta: "Görüşme talep edin",
    mailSubject: "Görüşme talebi",
    areasLabel: "Çalışma alanları",
    sampleNote: "Örnek ekran, temsili veriler.",
    areas: [
      {
        name: "Kurumsal yazılım",
        text: "Talep, onay, teklif ve raporlama süreçleri için kuruma özel web uygulamaları.",
        screen: "Örnek ekran: satın alma taleplerinin onay durumları",
      },
      {
        name: "Mobil uygulama",
        text: "Saha ekipleri ve müşteriler için, kurum sistemleriyle çalışan uygulamalar.",
        screen: "Örnek ekran: saha ekibinin günlük ziyaret planı ve telefon uygulaması",
      },
      {
        name: "Sistem entegrasyonu",
        text: "ERP, CRM, muhasebe ve e-ticaret sistemleri arasında izlenebilir veri akışı.",
        screen: "Örnek ekran: dört sistem arasındaki veri aktarımı ve işlem kaydı",
      },
      {
        name: "Yapay zekâ çözümleri",
        text: "Belge okuma ve sınıflandırma işlerinin otomasyonu. Son onay çalışanınızda.",
        screen: "Örnek ekran: faturadan okunan ve onay bekleyen bilgiler",
      },
      {
        name: "Bilişim danışmanlığı",
        text: "Yatırım öncesi mevcut durum değerlendirmesi, ürün ve teknoloji seçimi.",
        screen: "Örnek ekran: mevcut durum raporu ve yol haritası",
      },
    ],
    ids: { services: "hizmetler", consulting: "danismanlik", products: "urunler", contact: "iletisim" },
    services: {
      title: "Hizmetler",
      items: [
        {
          name: "Kurumsal yazılım geliştirme",
          text: "Excel ve e-posta üzerinde yürüyen işler, kullanıcı yetkileri ve işlem geçmişi olan tek bir uygulamada toplanır.",
        },
        {
          name: "Mobil uygulama geliştirme",
          text: "Android ve iOS sürümleri tek kod tabanında geliştirilir. Ekran tasarımı ve mağaza yayını kapsamın parçasıdır.",
        },
        {
          name: "Sistem entegrasyonu",
          text: "Sipariş, cari ve fatura kayıtları sistemler arasında otomatik aktarılır. Tamamlanmayan aktarımlar nedeniyle birlikte listelenir.",
        },
        {
          name: "SaaS ürün geliştirme",
          text: "Abonelikle satılacak yazılımlar üyelik, ödeme ve müşteri yönetimiyle birlikte kurgulanır.",
        },
        {
          name: "Yapay zekâ çözümleri",
          text: "Fatura, form ve sözleşmelerdeki bilgiler okunur, taslak kayıt hazırlanır. Son onayı kurumun çalışanı verir.",
        },
      ],
    },
    consulting: {
      title: "Bilişim danışmanlığı",
      intro: "Yazılım yatırımı öncesinde ve proje sürerken alınabilen, kapsamı belli çalışmalar. Her biri yazılı bir çıktıyla tamamlanır.",
      items: [
        {
          name: "Mevcut yazılım değerlendirmesi",
          text: "Kod yapısı, teknik borç ve bakım maliyeti incelenir.",
          output: "Bulgu ve öncelik raporu",
        },
        {
          name: "Süreç analizi",
          text: "Elle veya Excel üzerinde yürüyen işler çıkarılır, yazılıma uygun olanlar belirlenir.",
          output: "Süreç haritası ve kapsam dokümanı",
        },
        {
          name: "Ürün ve teknoloji seçimi",
          text: "Hazır ürün ile özel geliştirme, maliyet ve uyum açısından karşılaştırılır.",
          output: "Gerekçeli öneri raporu",
        },
        {
          name: "Şartname ve teklif değerlendirmesi",
          text: "Yazılım alımları için teknik şartname hazırlanır, gelen teklifler aynı ölçütlerle incelenir.",
          output: "Şartname ve karşılaştırma tablosu",
        },
        {
          name: "Proje yönetimi danışmanlığı",
          text: "Yazılım tedarikçisinin yürüttüğü projede kapsam, takvim ve teslimler kurum adına izlenir.",
          output: "Dönemsel durum raporu",
        },
      ],
    },
    method: {
      title: "Çalışma yöntemi",
      steps: [
        { name: "Keşif", text: "Hedefler, kullanılan sistemler ve kısıtlar ilk görüşmelerde netleşir." },
        { name: "Planlama", text: "Kapsam, takvim, bütçe ve kabul ölçütleri yazılı olarak onaylanır." },
        { name: "Geliştirme", text: "Çalışan ara sürümler kurumla birlikte değerlendirilir. Kod, test ve incelemeden geçer." },
        { name: "Yayın ve destek", text: "Geçiş ve kullanıcı eğitimi planlanır, bakımın kapsamı yazılı olarak belirlenir." },
      ],
    },
    company: {
      title: "Kurumsal yazılımdan gelen bir mühendislik ekibi",
      paragraphs: [
        "Argenext ekibi ERP, saha uygulamaları, sistem entegrasyonu, web ve mobil geliştirme alanlarında çalışmış mühendislerden oluşur. Projelerde ağırlıklı olarak .NET, Flutter ve Next.js kullanılır.",
        "Yapay zekâ araçları analiz, geliştirme ve test aşamalarını hızlandırır. Mimari kararları ve sürüm onayını mühendisler verir.",
      ],
    },
    products: {
      title: "Ürünler",
      intro: "Argenext, hizmetlerinin yanında kendi uygulamalarını da geliştirir.",
      all: "Uygulama kütüphanesi",
    },
    contact: {
      title: "Proje ve danışmanlık talepleri",
      text: "İhtiyacınızı ve kullandığınız sistemleri kısaca yazmanız yeterli. İlk görüşmede kapsamı birlikte değerlendiririz.",
      details: "İletişim ve şirket bilgileri",
      legalName: "Ticaret unvanı",
      address: "Merkez adresi",
      chamber: "Meslek odası",
      chamberName: "İstanbul Ticaret Odası",
    },
  },
};
