import type { Language } from "@/lib/site";

export type Tone = "ok" | "wait" | "stop" | "info";
type Cell = string | { tone: Tone; text: string };
export type Row = Cell[];

export type ScreensContent = {
  requests: {
    menuTitle: string;
    menu: string[];
    title: string;
    secondary: string;
    primary: string;
    head: string[];
    rows: Row[];
    shown: string;
    waiting: [string, string];
    approved: [string, string];
  };
  visits: { menuTitle: string; menu: string[]; title: string; primary: string; head: string[]; rows: Row[]; teams: [string, number, number][] };
  phone: { time: string; place: string; status: string; fields: [string, string][]; photos: [string, string]; signature: string; done: string };
  integration: {
    title: string;
    secondary: string;
    primary: string;
    service: [string, string];
    systems: [[string, string], [string, string], [string, string], [string, string]];
    head: string[];
    rows: Row[];
  };
  invoice: {
    document: string;
    number: string;
    lines: [string, string][];
    tax: [string, string];
    total: [string, string];
    title: string;
    fields: [string, string][];
    note: string;
    primary: string;
    secondary: string;
  };
  report: {
    title: string;
    secondary: string;
    head: string[];
    rows: Row[];
    roadmap: string;
    months: string[];
    /** label, start %, width %, text */
    bars: [string, number, number, string][];
  };
};

const t = (tone: Tone, text: string) => ({ tone, text });

export const screens: Record<Language, ScreensContent> = {
  en: {
    requests: {
      menuTitle: "Requests",
      menu: ["Requests", "Quotations", "Orders", "Suppliers", "Reports"],
      title: "Purchase requests",
      secondary: "Export",
      primary: "New request",
      head: ["No.", "Subject", "Department", "Amount", "Status"],
      rows: [
        ["2841", "Meeting room equipment", "Sales", "€1,240", t("wait", "Manager")],
        ["2840", "Annual software license", "IT", "€7,950", t("wait", "Finance")],
        ["2838", "Training and certificates", "People", "€700", t("ok", "Approved")],
        ["2835", "Trade fair stand", "Marketing", "€4,760", t("info", "Quotation")],
        ["2834", "Spare parts", "Maintenance", "€1,635", t("ok", "Approved")],
        ["2829", "Vehicle rental", "Admin", "€2,420", t("stop", "Declined")],
        ["2826", "Office furniture", "Admin", "€1,050", t("ok", "Approved")],
      ],
      shown: "7 of 42 requests",
      waiting: ["Waiting:", "9"],
      approved: ["Approved this month:", "€31,800"],
    },
    visits: {
      menuTitle: "Field team",
      menu: ["Today", "Map", "Locations", "Forms", "Reports"],
      title: "Visit plan, 16 December",
      primary: "Add visit",
      head: ["Time", "Location", "Subject", "Status"],
      rows: [
        ["09:00", "North branch", "Monthly service", t("ok", "Completed")],
        ["10:30", "Assembly site", "Installation", t("ok", "Completed")],
        ["13:00", "Head office", "Fault report", t("info", "On site")],
        ["14:45", "East branch", "Annual count", t("wait", "Next")],
        ["16:15", "City store", "Monthly service", t("wait", "Next")],
      ],
      teams: [
        ["Team 1", 2, 5],
        ["Team 2", 4, 6],
        ["Team 3", 3, 4],
      ],
    },
    phone: {
      time: "Visit at 13:00",
      place: "Head office",
      status: "On site",
      fields: [
        ["Subject", "Fault report 1187"],
        ["Device", "Air handling unit, floor 2"],
        ["Work done", "Filter replaced"],
      ],
      photos: ["Photo 1", "Photo 2"],
      signature: "Signature",
      done: "Complete visit",
    },
    integration: {
      title: "Integrations",
      secondary: "Logs",
      primary: "New connection",
      service: ["Transfer service", "1,284 records today"],
      systems: [
        ["E-commerce", "Orders, returns"],
        ["CRM", "Customers, quotes"],
        ["ERP", "Stock, accounts"],
        ["Accounting", "Invoices, payments"],
      ],
      head: ["Time", "Operation", "Direction", "Status"],
      rows: [
        ["14:02", "Order 10482", "E-commerce, ERP", t("ok", "Transferred")],
        ["14:01", "Account update", "CRM, ERP", t("ok", "Transferred")],
        ["13:58", "Invoice 7731", "ERP, Accounting", t("wait", "Retrying")],
        ["13:55", "Order 10481", "E-commerce, ERP", t("ok", "Transferred")],
      ],
    },
    invoice: {
      document: "INVOICE",
      number: "SMP-2026-00418",
      lines: [
        ["Copy paper", "540.00"],
        ["Toner", "460.00"],
        ["Filing cabinet", "215.00"],
      ],
      tax: ["VAT 20%", "243.00"],
      total: ["Total", "€1,458.00"],
      title: "Details read",
      fields: [
        ["Supplier", "Sample Stationery"],
        ["Invoice no.", "SMP-2026-00418"],
        ["Date", "11 Dec 2026"],
        ["Due date", "10 Jan 2027"],
        ["VAT", "€243.00"],
        ["Total", "€1,458.00"],
      ],
      note: "Matched to order 4417. The accounting entry is waiting for your approval.",
      primary: "Approve",
      secondary: "Correct",
    },
    report: {
      title: "Assessment of the current situation",
      secondary: "Download report",
      head: ["Finding", "Effect", "Priority"],
      rows: [
        ["Quotations are kept in three separate files", "Version confusion", t("stop", "High")],
        ["Stock data is entered by hand", "2 hours lost a day", t("stop", "High")],
        ["Reports are prepared at month end", "Late decisions", t("wait", "Medium")],
        ["The old module is not maintained", "Risky changes", t("wait", "Medium")],
      ],
      roadmap: "Roadmap",
      months: ["January", "February", "March", "April"],
      bars: [
        ["Quotation management", 0, 42, "Design and development"],
        ["Stock integration", 28, 36, "ERP connection"],
        ["Management reports", 58, 30, "Dashboard"],
        ["Old module", 70, 30, "Phased move"],
      ],
    },
  },
  tr: {
    requests: {
      menuTitle: "Talep yönetimi",
      menu: ["Talepler", "Teklifler", "Siparişler", "Tedarikçiler", "Raporlar"],
      title: "Satın alma talepleri",
      secondary: "Dışa aktar",
      primary: "Yeni talep",
      head: ["No", "Konu", "Birim", "Tutar", "Durum"],
      rows: [
        ["2841", "Toplantı odası donanımı", "Satış", "48.600 TL", t("wait", "Müdür onayı")],
        ["2840", "Yıllık yazılım lisansı", "Bilgi işlem", "312.000 TL", t("wait", "Mali onay")],
        ["2838", "Eğitim ve belgelendirme", "Personel", "27.450 TL", t("ok", "Onaylandı")],
        ["2835", "Fuar standı", "Pazarlama", "186.900 TL", t("info", "Teklif bekliyor")],
        ["2834", "Yedek parça", "Bakım", "64.120 TL", t("ok", "Onaylandı")],
        ["2829", "Araç kiralama", "İdari işler", "95.000 TL", t("stop", "Reddedildi")],
        ["2826", "Ofis mobilyası", "İdari işler", "41.300 TL", t("ok", "Onaylandı")],
      ],
      shown: "7 / 42 talep gösteriliyor",
      waiting: ["Bekleyen:", "9"],
      approved: ["Bu ay onaylanan:", "1.248.300 TL"],
    },
    visits: {
      menuTitle: "Saha ekibi",
      menu: ["Bugün", "Harita", "Noktalar", "Formlar", "Raporlar"],
      title: "16 Aralık ziyaret planı",
      primary: "Ziyaret ekle",
      head: ["Saat", "Nokta", "Konu", "Durum"],
      rows: [
        ["09:00", "Kadıköy şubesi", "Aylık bakım", t("ok", "Tamamlandı")],
        ["10:30", "Gebze tesisi", "Kurulum", t("ok", "Tamamlandı")],
        ["13:00", "Merkez ofis", "Arıza kaydı", t("info", "Sahada")],
        ["14:45", "Bursa şubesi", "Yıllık sayım", t("wait", "Sırada")],
        ["16:15", "İzmir mağazası", "Aylık bakım", t("wait", "Sırada")],
      ],
      teams: [
        ["1. ekip", 2, 5],
        ["2. ekip", 4, 6],
        ["3. ekip", 3, 4],
      ],
    },
    phone: {
      time: "13:00 ziyareti",
      place: "Merkez ofis",
      status: "Sahada",
      fields: [
        ["Konu", "Arıza kaydı 1187"],
        ["Cihaz", "Klima santrali, 2. kat"],
        ["Yapılan iş", "Filtre değişimi"],
      ],
      photos: ["Fotoğraf 1", "Fotoğraf 2"],
      signature: "Yetkili imzası",
      done: "Ziyareti tamamla",
    },
    integration: {
      title: "Entegrasyonlar",
      secondary: "Kayıtlar",
      primary: "Yeni bağlantı",
      service: ["Aktarım servisi", "1.284 kayıt, bugün"],
      systems: [
        ["E-ticaret", "Sipariş, iade"],
        ["CRM", "Müşteri, teklif"],
        ["ERP", "Stok, cari, sipariş"],
        ["Muhasebe", "Fatura, tahsilat"],
      ],
      head: ["Saat", "İşlem", "Yön", "Durum"],
      rows: [
        ["14:02", "Sipariş 10482", "E-ticaret, ERP", t("ok", "Aktarıldı")],
        ["14:01", "Cari kart güncellemesi", "CRM, ERP", t("ok", "Aktarıldı")],
        ["13:58", "Fatura 7731", "ERP, Muhasebe", t("wait", "Yeniden deneniyor")],
        ["13:55", "Sipariş 10481", "E-ticaret, ERP", t("ok", "Aktarıldı")],
      ],
    },
    invoice: {
      document: "FATURA",
      number: "ORN2026000418",
      lines: [
        ["Fotokopi kâğıdı", "21.600,00"],
        ["Toner", "18.450,00"],
        ["Arşiv dolabı", "8.550,00"],
      ],
      tax: ["KDV %20", "9.720,00"],
      total: ["Toplam", "58.320,00 TL"],
      title: "Okunan bilgiler",
      fields: [
        ["Satıcı", "Örnek Kırtasiye"],
        ["Fatura no", "ORN2026000418"],
        ["Tarih", "11.12.2026"],
        ["Vade", "10.01.2027"],
        ["KDV", "9.720,00 TL"],
        ["Toplam", "58.320,00 TL"],
      ],
      note: "Sipariş 4417 ile eşleşti. Muhasebe kaydı onayınızı bekliyor.",
      primary: "Onayla",
      secondary: "Düzelt",
    },
    report: {
      title: "Mevcut durum değerlendirmesi",
      secondary: "Raporu indir",
      head: ["Bulgu", "Etkisi", "Öncelik"],
      rows: [
        ["Teklifler üç ayrı dosyada tutuluyor", "Sürüm karışıklığı", t("stop", "Yüksek")],
        ["Stok bilgisi elle giriliyor", "Günde 2 saat kayıp", t("stop", "Yüksek")],
        ["Raporlar ay sonunda hazırlanıyor", "Geç karar", t("wait", "Orta")],
        ["Eski modülün bakımı yapılmıyor", "Değişiklik riski", t("wait", "Orta")],
      ],
      roadmap: "Yol haritası",
      months: ["Ocak", "Şubat", "Mart", "Nisan"],
      bars: [
        ["Teklif yönetimi", 0, 42, "Tasarım ve geliştirme"],
        ["Stok entegrasyonu", 28, 36, "ERP bağlantısı"],
        ["Yönetim raporları", 58, 30, "Pano"],
        ["Eski modül geçişi", 70, 30, "Kademeli geçiş"],
      ],
    },
  },
};
