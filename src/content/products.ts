import type { ProductSlug } from "@/data/apps";
import type { Language } from "@/lib/site";

export type Answer = {
  id: string;
  question: string;
  answer: string[];
  /** `href` without the language: a page of a product, see productPath. */
  link?: { label: string; product: ProductSlug; page?: "help" | "faq" | "privacy"; hash?: string };
};

export type ProductText = {
  metaTitle: string;
  /** One or two plain sentences: search engines, AI assistants and llms.txt show them. */
  description: string;
  lead: string;
  status: string;
  does: { name: string; text: string }[];
  /** A film of the help pages and what happens in it. */
  how: { title: string; film: string; steps: string[] };
  facts: { title: string; paragraphs: string[] }[];
  faqDescription: string;
  faq: Answer[];
};

/** What the products do, for people and for machines. Only what the app really does; what is not out yet is called that. */
export const products: Record<ProductSlug, Record<Language, ProductText>> = {
  zivmo: {
    en: {
      metaTitle: "Zivmo: cast videos, photos and music from phone to TV",
      description:
        "Zivmo is an Android app that plays the videos, photos and music of a phone on a smart TV over the Wi-Fi at home, with Google Cast or DLNA. It needs no cable, no extra device and no account.",
      lead: "Zivmo plays the videos, photos and music of a phone on the TV, over the Wi-Fi at home. It needs no cable, no extra device and no account.",
      status: "The Android app is being prepared for Google Play. An iPhone version for the App Store is planned after it.",
      does: [
        { name: "Videos, photos and songs", text: "A tap on a file plays it on the TV. The phone is the remote: pause, skip and volume, also from the notification." },
        { name: "Subtitles", text: "An .srt or .vtt file with the same name as the video is found by itself, any other one can be chosen. Not every TV shows subtitles." },
        { name: "The whole phone screen", text: "On the TV through the phone's own mirroring, if both support it. Or in the browser of a TV, computer or tablet on the same Wi-Fi, protected by a code." },
        { name: "Names for TVs", text: "Each TV can get a name of its own, and a card on the screen shows which one it is." },
        { name: "One after another", text: "With Premium, photos run as a slideshow, and several videos or songs play in a row." },
      ],
      how: {
        title: "How it works",
        film: "cast",
        steps: [
          "The phone and the TV are in the same Wi-Fi. Zivmo lists the TVs that it finds.",
          "A tap on a photo, a video or a song sends it to the TV.",
          "The TV plays the file, and the phone is the remote.",
        ],
      },
      facts: [
        {
          title: "Which TVs",
          paragraphs: [
            "TVs and devices with Google Cast (Chromecast built-in), and TVs and media boxes with DLNA. Many models of Samsung, LG, Sony, Philips, Hisense and Panasonic have one of the two, but not all of them.",
            "During the setup Zivmo can show a test card on the TV, so everybody sees that it works before paying for anything. AirPlay, Roku and Fire TV are not supported.",
          ],
        },
        {
          title: "Requirements",
          paragraphs: [
            "A phone with Android 7.0 or later, in the same Wi-Fi as the TV. A guest network, or a VPN on the phone, keeps the two apart.",
            "Sound in the browser during mirroring needs Android 10 or later, and some apps keep their sound to themselves.",
          ],
        },
        {
          title: "What it does not do",
          paragraphs: [
            "Zivmo plays files that are on the phone. It does not play streaming services, and it does not download films, music or subtitles. Some film apps do not allow their screen to be shown.",
            "Not every TV plays every file format. The app checks the format first and says so when a file will probably not play.",
          ],
        },
        {
          title: "Free and Premium",
          paragraphs: [
            "Casting is free and not limited, with ads. No ad appears while something is playing.",
            "Premium removes the ads and adds the slideshow, playlists, and sound in the browser. It is a weekly or yearly subscription, or a lifetime plan that is paid once. The app shows the price before the purchase.",
          ],
        },
        {
          title: "Data",
          paragraphs: [
            "The files go straight from the phone to the TV and are not uploaded anywhere. The free version shows ads from Google AdMob; the privacy policy says which data they use.",
          ],
        },
      ],
      faqDescription: "Answers about Zivmo: which TVs work, casting without a cable or Chromecast, subtitles, screen mirroring, price, data, Android and iPhone.",
      faq: [
        {
          id: "without-cable",
          question: "How can I play a video from my phone on the TV without a cable?",
          answer: [
            "Connect the phone and the TV to the same Wi-Fi, choose the TV in Zivmo and tap the video. It plays on the TV, and the phone becomes the remote. The TV needs Google Cast or DLNA, which many smart TVs have.",
          ],
          link: { label: "Help with animations", product: "zivmo", page: "help" },
        },
        {
          id: "chromecast",
          question: "Do I need a Chromecast or another device?",
          answer: [
            "Not if the TV has Google Cast built in or supports DLNA. In the settings of the TV, DLNA is often called media sharing. A TV with neither of them needs a small device with Google Cast at its HDMI port.",
          ],
        },
        {
          id: "tvs",
          question: "Which TVs does Zivmo work with?",
          answer: [
            "With TVs and devices that have Google Cast (Chromecast built-in), and with TVs and media boxes that support DLNA. Many models of Samsung, LG, Sony, Philips, Hisense and Panasonic do, but not all of them. A test card in the setup shows whether yours works, before you pay for anything.",
            "Roku, Fire TV and AirPlay are not supported.",
          ],
        },
        {
          id: "photos",
          question: "How do I show the photos on my phone on the TV?",
          answer: [
            "Open the photos in Zivmo and tap one. The next one comes with a tap on the phone. With Premium they run by themselves as a slideshow, also with the phone's screen off.",
          ],
        },
        {
          id: "subtitles",
          question: "Does Zivmo show subtitles?",
          answer: [
            "Yes, .srt and .vtt files. If the file lies next to the video and has the same name, Zivmo finds it by itself. You need the subtitle file yourself, and not every TV shows subtitles.",
          ],
        },
        {
          id: "mirroring",
          question: "What is the difference between casting and screen mirroring?",
          answer: [
            "Casting sends one file. The TV plays it by itself, and you can use the phone for other things meanwhile. Mirroring shows everything that is on the phone's screen, also messages. Zivmo can do both.",
          ],
        },
        {
          id: "browser",
          question: "Can I show my phone's screen on a computer or a tablet?",
          answer: [
            "Yes. Zivmo shows an address and a code. Open the address in a browser on the same Wi-Fi and type the code. The picture stays in your network and is not recorded. Sound in the browser is a part of Premium and needs Android 10 or later.",
          ],
        },
        {
          id: "streaming",
          question: "Can Zivmo play Netflix, YouTube or other streaming services?",
          answer: [
            "No. Zivmo plays files that are stored on your phone. For streaming services, use the app on the TV itself. Many film apps also do not allow the phone's screen to be mirrored.",
          ],
        },
        {
          id: "upload",
          question: "Are my videos and photos uploaded somewhere?",
          answer: [
            "No. They go straight from the phone to the TV over your own Wi-Fi. There is no account, and we have no server that receives them.",
          ],
          link: { label: "Privacy policy", product: "zivmo", page: "privacy" },
        },
        {
          id: "mobile-data",
          question: "Does casting use my mobile data?",
          answer: [
            "The files use none, they stay in your Wi-Fi. Only the ads, Google Cast and a purchase need the internet.",
          ],
        },
        {
          id: "price",
          question: "Is Zivmo free?",
          answer: [
            "Casting is free and not limited, with ads. No ad appears while something is playing. Premium removes the ads and adds the slideshow, playlists, and sound in the browser. It is a weekly or yearly subscription, or a lifetime plan that is paid once.",
          ],
          link: { label: "Cancel, refund, withdraw", product: "zivmo", page: "help", hash: "cancel" },
        },
        {
          id: "not-found",
          question: "My TV does not show up. What can I do?",
          answer: [
            "Connect the phone and the TV to the same Wi-Fi, not to a guest network. Switch off the VPN on the phone. Then switch the TV off and on and search again. On some TVs, DLNA or media sharing has to be switched on first.",
          ],
          link: { label: "TV not showing up: the steps", product: "zivmo", page: "help", hash: "tv" },
        },
        {
          id: "iphone",
          question: "Is there a version for iPhone?",
          answer: [
            "Not yet. The Android app comes first, and an iPhone version for the App Store is planned. Until then, an iPhone can send videos and photos to many newer TVs with AirPlay, which is a part of iOS.",
          ],
        },
        {
          id: "release",
          question: "When can I download Zivmo?",
          answer: [
            "It is being prepared for Google Play. There is no date yet. When it is out, the link will stand on the page of Zivmo.",
          ],
          link: { label: "Zivmo", product: "zivmo" },
        },
        {
          id: "remote",
          question: "Can the phone also replace the remote of the TV?",
          answer: [
            "While Zivmo plays something, the phone pauses it, skips and changes the volume. For all the keys of the TV there is our second app, Zivmo Remote.",
          ],
          link: { label: "Zivmo Remote", product: "zivmo-remote" },
        },
      ],
    },
    tr: {
      metaTitle: "Zivmo: telefondan TV'ye video, fotoğraf ve müzik yansıtma",
      description:
        "Zivmo, telefondaki video, fotoğraf ve müziği evdeki Wi-Fi üzerinden, Google Cast veya DLNA ile akıllı televizyonda oynatan Android uygulamasıdır. Kablo, ek cihaz ve hesap gerektirmez.",
      lead: "Zivmo, telefondaki video, fotoğraf ve müziği evdeki Wi-Fi üzerinden televizyonda oynatır. Kablo, ek cihaz ve hesap gerekmez.",
      status: "Android uygulaması Google Play için hazırlanıyor. Ardından App Store için bir iPhone sürümü planlanıyor.",
      does: [
        { name: "Video, fotoğraf ve şarkılar", text: "Bir dosyaya dokunulduğunda televizyonda oynar. Telefon kumanda olur: duraklatma, ileri sarma ve ses, bildirimden de yönetilir." },
        { name: "Altyazı", text: "Videoyla aynı adı taşıyan .srt veya .vtt dosyası kendiliğinden bulunur, başka bir dosya da seçilebilir. Her televizyon altyazı göstermez." },
        { name: "Telefonun bütün ekranı", text: "Telefon ve televizyon destekliyorsa telefonun kendi ekran yansıtma özelliğiyle televizyonda. Ya da aynı Wi-Fi'daki televizyon, bilgisayar veya tabletin tarayıcısında, kodla korunarak." },
        { name: "Televizyonlara ad", text: "Her televizyona ayrı bir ad verilebilir. Ekranda beliren kart hangisi olduğunu gösterir." },
        { name: "Art arda oynatma", text: "Premium ile fotoğraflar slayt gösterisi olarak ilerler, seçilen videolar veya şarkılar sırayla oynar." },
      ],
      how: {
        title: "Nasıl çalışır",
        film: "cast",
        steps: [
          "Telefon ve televizyon aynı Wi-Fi'dadır. Zivmo bulduğu televizyonları listeler.",
          "Fotoğrafa, videoya veya şarkıya dokunulduğunda dosya televizyona gider.",
          "Dosyayı televizyon oynatır, telefon kumanda olur.",
        ],
      },
      facts: [
        {
          title: "Hangi televizyonlar",
          paragraphs: [
            "Google Cast (Chromecast built-in) bulunan televizyon ve cihazlar ile DLNA destekleyen televizyon ve medya kutuları. Birçok Samsung, LG, Sony, Philips, Hisense ve Panasonic modelinde ikisinden biri vardır, ama hepsinde yoktur.",
            "Kurulum sırasında Zivmo televizyonda bir test kartı gösterebilir. Böylece ödeme yapmadan önce çalıştığı görülür. AirPlay, Roku ve Fire TV desteklenmez.",
          ],
        },
        {
          title: "Gerekenler",
          paragraphs: [
            "Android 7.0 veya üstü bir telefon ve aynı Wi-Fi'da bir televizyon. Misafir ağı veya telefondaki VPN ikisini birbirinden ayırır.",
            "Ekran yansıtılırken tarayıcıda ses için Android 10 veya üstü gerekir. Bazı uygulamalar sesini paylaşmaz.",
          ],
        },
        {
          title: "Neler yapmaz",
          paragraphs: [
            "Zivmo telefonda kayıtlı dosyaları oynatır. Çevrimiçi yayın hizmetlerini oynatmaz; film, müzik veya altyazı indirmez. Bazı film uygulamaları ekranının gösterilmesine izin vermez.",
            "Her televizyon her dosya biçimini oynatmaz. Uygulama biçimi önce kontrol eder ve dosya büyük olasılıkla oynamayacaksa bunu söyler.",
          ],
        },
        {
          title: "Ücretsiz ve Premium",
          paragraphs: [
            "Televizyonda oynatma ücretsizdir ve sınırı yoktur; reklam gösterilir. Bir şey oynarken reklam çıkmaz.",
            "Premium reklamları kaldırır; slayt gösterisini, oynatma listelerini ve tarayıcıda sesi açar. Haftalık veya yıllık aboneliktir, bir kez ödenen ömür boyu plan da vardır. Fiyat satın almadan önce uygulamada görünür.",
          ],
        },
        {
          title: "Veriler",
          paragraphs: [
            "Dosyalar telefondan doğrudan televizyona gider, hiçbir yere yüklenmez. Ücretsiz sürüm Google AdMob reklamları gösterir; hangi verilerin kullanıldığı gizlilik politikasında yazar.",
          ],
        },
      ],
      faqDescription: "Zivmo hakkında yanıtlar: hangi televizyonlarda çalışır, kablosuz ve Chromecast'siz oynatma, altyazı, ekran yansıtma, ücret, veriler, Android ve iPhone.",
      faq: [
        {
          id: "without-cable",
          question: "Telefondaki videoyu kablosuz olarak televizyonda nasıl izlerim?",
          answer: [
            "Telefonu ve televizyonu aynı Wi-Fi'ya bağlayın, Zivmo'da televizyonu seçin ve videoya dokunun. Video televizyonda oynar, telefon kumanda olur. Televizyonda Google Cast veya DLNA bulunmalıdır; birçok akıllı televizyonda vardır.",
          ],
          link: { label: "Animasyonlu yardım", product: "zivmo", page: "help" },
        },
        {
          id: "chromecast",
          question: "Chromecast veya başka bir cihaz gerekir mi?",
          answer: [
            "Televizyonda Google Cast varsa veya DLNA destekleniyorsa gerekmez. DLNA, televizyon ayarlarında çoğu zaman medya paylaşımı adıyla geçer. İkisi de yoksa HDMI girişine takılan, Google Cast'li küçük bir cihaz gerekir.",
          ],
        },
        {
          id: "tvs",
          question: "Zivmo hangi televizyonlarda çalışır?",
          answer: [
            "Google Cast (Chromecast built-in) bulunan televizyon ve cihazlarda, DLNA destekleyen televizyon ve medya kutularında. Birçok Samsung, LG, Sony, Philips, Hisense ve Panasonic modeli buna dahildir, ama hepsi değil. Kurulumdaki test kartı, ödeme yapmadan önce sizin televizyonunuzda çalışıp çalışmadığını gösterir.",
            "Roku, Fire TV ve AirPlay desteklenmez.",
          ],
        },
        {
          id: "photos",
          question: "Telefondaki fotoğrafları televizyonda nasıl gösteririm?",
          answer: [
            "Zivmo'da fotoğrafları açıp birine dokunun. Sonrakine telefondan bir dokunuşla geçilir. Premium ile fotoğraflar, telefonun ekranı kapalıyken de kendiliğinden slayt gösterisi olarak ilerler.",
          ],
        },
        {
          id: "subtitles",
          question: "Zivmo altyazı gösterir mi?",
          answer: [
            "Evet, .srt ve .vtt dosyalarını gösterir. Dosya videonun yanındaysa ve aynı adı taşıyorsa Zivmo onu kendisi bulur. Altyazı dosyası sizde olmalıdır. Her televizyon altyazı göstermez.",
          ],
        },
        {
          id: "mirroring",
          question: "Televizyonda oynatma ile ekran yansıtma arasındaki fark nedir?",
          answer: [
            "Oynatmada televizyona tek bir dosya gider. Dosyayı televizyon kendisi oynatır, siz bu sırada telefonu başka işler için kullanabilirsiniz. Ekran yansıtmada telefonun ekranındaki her şey görünür, mesajlar da. Zivmo ikisini de yapar.",
          ],
        },
        {
          id: "browser",
          question: "Telefonun ekranını bilgisayarda veya tablette gösterebilir miyim?",
          answer: [
            "Evet. Zivmo bir adres ve bir kod gösterir. Adresi aynı Wi-Fi'daki bir tarayıcıda açıp kodu yazın. Görüntü ağınızda kalır ve kaydedilmez. Tarayıcıda ses Premium'a dahildir ve Android 10 veya üstünü gerektirir.",
          ],
        },
        {
          id: "streaming",
          question: "Zivmo; Netflix, YouTube veya başka yayın hizmetlerini oynatır mı?",
          answer: [
            "Hayır. Zivmo telefonunuzda kayıtlı dosyaları oynatır. Yayın hizmetleri için televizyonun kendi uygulamasını kullanın. Birçok film uygulaması telefon ekranının yansıtılmasına da izin vermez.",
          ],
        },
        {
          id: "upload",
          question: "Videolarım ve fotoğraflarım bir yere yükleniyor mu?",
          answer: [
            "Hayır. Kendi Wi-Fi ağınız üzerinden telefondan doğrudan televizyona gider. Hesap yoktur, bunları alan bir sunucumuz da yoktur.",
          ],
          link: { label: "Gizlilik politikası", product: "zivmo", page: "privacy" },
        },
        {
          id: "mobile-data",
          question: "Televizyonda oynatmak mobil veri harcar mı?",
          answer: [
            "Dosyalar harcamaz, Wi-Fi ağınızda kalır. İnternet yalnızca reklamlar, Google Cast ve satın alma için gerekir.",
          ],
        },
        {
          id: "price",
          question: "Zivmo ücretsiz mi?",
          answer: [
            "Televizyonda oynatma ücretsizdir ve sınırı yoktur; reklam gösterilir. Bir şey oynarken reklam çıkmaz. Premium reklamları kaldırır; slayt gösterisini, oynatma listelerini ve tarayıcıda sesi açar. Haftalık veya yıllık aboneliktir, bir kez ödenen ömür boyu plan da vardır.",
          ],
          link: { label: "İptal, iade ve cayma", product: "zivmo", page: "help", hash: "cancel" },
        },
        {
          id: "not-found",
          question: "Televizyonum listede görünmüyor. Ne yapabilirim?",
          answer: [
            "Telefonu ve televizyonu aynı Wi-Fi'ya bağlayın, misafir ağını kullanmayın. Telefondaki VPN'i kapatın. Ardından televizyonu kapatıp açın ve yeniden arayın. Bazı televizyonlarda önce DLNA veya medya paylaşımı açılmalıdır.",
          ],
          link: { label: "Televizyon görünmüyorsa adımlar", product: "zivmo", page: "help", hash: "tv" },
        },
        {
          id: "iphone",
          question: "iPhone sürümü var mı?",
          answer: [
            "Henüz yok. Önce Android uygulaması çıkacak, App Store için bir iPhone sürümü planlanıyor. O zamana kadar iPhone, iOS'un parçası olan AirPlay ile birçok yeni televizyona video ve fotoğraf gönderebilir.",
          ],
        },
        {
          id: "release",
          question: "Zivmo'yu ne zaman indirebilirim?",
          answer: [
            "Google Play için hazırlanıyor, henüz bir tarih yok. Yayınlandığında bağlantısı Zivmo sayfasında yer alacak.",
          ],
          link: { label: "Zivmo", product: "zivmo" },
        },
        {
          id: "remote",
          question: "Telefon televizyonun kumandasının yerini de tutar mı?",
          answer: [
            "Zivmo bir şey oynatırken telefon duraklatır, ileri sarar ve sesi değiştirir. Televizyonun bütün tuşları için ikinci uygulamamız Zivmo Kumanda var.",
          ],
          link: { label: "Zivmo Kumanda", product: "zivmo-remote" },
        },
      ],
    },
  },
  "zivmo-remote": {
    en: {
      metaTitle: "Zivmo Remote: TV remote app for the phone",
      description:
        "Zivmo Remote is an Android app that turns a phone into the remote of a smart TV over the Wi-Fi at home. It is made for LG webOS, Samsung, Google TV, Android TV and Roku, and needs no infrared, no extra device and no account.",
      lead: "Zivmo Remote makes a phone the remote of the TV, over the Wi-Fi at home. The phone needs no infrared, and there is no extra device and no account.",
      status: "The Android app is being tested and prepared for Google Play. An iPhone version for the App Store is planned after it.",
      does: [
        { name: "All the keys", text: "On and off, volume, channels, arrows, numbers, inputs and the colour keys: the app shows every key that the TV lets apps use." },
        { name: "Touchpad and typing", text: "A finger on the phone moves the selection on the TV, on LG the arrow on the screen. What is typed on the phone appears in the search field of the TV. On LG the words can also go straight to YouTube." },
        { name: "Apps of the TV", text: "The apps on the TV open with a tap on the phone." },
        { name: "Shortcuts of one's own", text: "A website, an app, a channel or several steps in a row open with one tap, or with a sign that the finger draws on the touchpad. One shortcut is free." },
        { name: "Switching on", text: "If the settings of the TV allow it, the phone also switches the TV on." },
        { name: "Motion", text: "With Premium, the phone steers like a pointer: hold the thumb on the field and turn the phone." },
        { name: "A photo of one's own remote", text: "With Premium, the photo becomes the keys. The app finds the buttons on the phone itself. One that it does not know asks what it does when it is first pressed." },
        { name: "On the home screen", text: "With Premium, the remote is also a widget: volume, channels, arrows and shortcuts without opening the app." },
      ],
      how: {
        title: "The first connection",
        film: "allow",
        steps: [
          "The phone and the TV are in the same Wi-Fi. The app lists the TVs that it finds.",
          "The TV asks whether the phone may control it. LG and Samsung want a yes on the screen, Google TV shows a code for the phone.",
          "After that the TV does not ask again, and the keys work.",
        ],
      },
      facts: [
        {
          title: "Which TVs",
          paragraphs: [
            "Zivmo Remote is made for TVs with LG webOS, for Samsung from 2016, for Google TV and Android TV (many models of Sony, Philips, TCL and Xiaomi among them), and for Roku.",
            "The app is still being tested on real TVs. The confirmed list will stand here when it is released. TVs that cannot join a network need a remote with infrared.",
          ],
        },
        {
          title: "Requirements",
          paragraphs: [
            "A phone with Android 7.0 or later, in the same Wi-Fi as the TV. A guest network, or a VPN on the phone, keeps the two apart.",
          ],
        },
        {
          title: "Free and Premium",
          paragraphs: [
            "The whole remote is free for every brand, with ads. An ad never covers a key and never stands beside one.",
            "Premium removes the ads and adds motion control, the photo of one's own remote, one tap between several TVs, any number of shortcuts, and the remote as a widget. It is a weekly or yearly subscription, or a lifetime plan that is paid once. The app shows the price before the purchase.",
          ],
        },
        {
          title: "Data",
          paragraphs: [
            "Keys and texts go straight from the phone to the TV, and the photo of the remote, shortcuts and drawings stay on the phone. A search on YouTube or in the browser of the TV is made by the TV itself. The free version shows ads from Google AdMob; the privacy policy says which data they use.",
          ],
        },
        {
          title: "Independent",
          paragraphs: [
            "Zivmo Remote is not an app of a TV maker. The brand names belong to their owners and only say which TVs the app is made for.",
          ],
        },
      ],
      faqDescription: "Answers about Zivmo Remote: using the phone as a TV remote, a lost remote, LG, Samsung, Google TV and Roku, switching on, typing, shortcuts, widget, price, Android and iPhone.",
      faq: [
        {
          id: "phone-as-remote",
          question: "Can I use my phone as a TV remote?",
          answer: [
            "Yes, if the TV is a smart TV in the same Wi-Fi as the phone. Zivmo Remote finds the TV, the TV asks once for permission, and then the phone has its keys, a touchpad and a keyboard.",
          ],
          link: { label: "Help with animations", product: "zivmo-remote", page: "help" },
        },
        {
          id: "lost-remote",
          question: "I lost the remote of my TV. Does Zivmo Remote help?",
          answer: [
            "Yes, if the TV is already in your Wi-Fi. A Google TV shows a code that you type on the phone, so you do not need the old remote. LG and Samsung want a yes on the TV the first time. Without the old remote you can try a USB mouse or keyboard in the USB port of the TV for this answer.",
            "If the TV is not in your Wi-Fi yet, you need its own remote or a replacement once, to connect it.",
          ],
        },
        {
          id: "infrared",
          question: "Does the phone need an infrared sensor?",
          answer: [
            "No. The keys go over the Wi-Fi. That is why the TV has to be a smart TV in the same network, and why it also works without pointing the phone at the TV.",
          ],
        },
        {
          id: "tvs",
          question: "Which TVs is Zivmo Remote made for?",
          answer: [
            "For TVs with LG webOS, for Samsung from 2016, for Google TV and Android TV (many models of Sony, Philips, TCL and Xiaomi among them), and for Roku. The app is still being tested on real TVs, and the confirmed list will be published with the release.",
          ],
        },
        {
          id: "switch-on",
          question: "Can the phone switch the TV on?",
          answer: [
            "Often, yes. Connect once while the TV is on, and allow phones to switch it on in the settings of the TV. A TV that sleeps deeply or has no power can only be switched on by its own remote or button.",
          ],
          link: { label: "Switch the TV on from the phone: the steps", product: "zivmo-remote", page: "help", hash: "power" },
        },
        {
          id: "typing",
          question: "Can I type on the TV with the phone?",
          answer: [
            "Yes. Open a search field on the TV and type on the phone. That is faster than choosing letter by letter with the arrows.",
            "Some apps on the TV, YouTube and Netflix among them, often draw a keyboard of their own that a phone cannot reach. For YouTube on LG there is a search in the app: the phone sends the words, and the TV opens the results.",
          ],
          link: { label: "Type on the TV from the phone: the steps", product: "zivmo-remote", page: "help", hash: "type" },
        },
        {
          id: "shortcuts",
          question: "Can one tap open a website, an app or a channel on the TV?",
          answer: [
            "Yes, with a shortcut. It opens a website in the browser of the TV, an app, a channel, or takes several steps in a row, for example: open an app, wait, press OK. You can also draw a sign for it on the touchpad, such as a Z. One shortcut is free, any number is a part of Premium. Not every TV lets a phone open websites.",
          ],
          link: { label: "Shortcuts and drawings: the steps", product: "zivmo-remote", page: "help", hash: "shortcuts" },
        },
        {
          id: "widget",
          question: "Is there a TV remote widget for the home screen?",
          answer: [
            "Yes, on Android, with Premium. In its smallest size it has volume and channels; larger, it also has the arrows, OK, back, home and up to three shortcuts. The keys work without opening the app. The first key after a pause can take about a second.",
          ],
          link: { label: "The remote on the home screen: the steps", product: "zivmo-remote", page: "help", hash: "widget" },
        },
        {
          id: "several",
          question: "Can I control several TVs?",
          answer: [
            "Yes. In the free version you search for the other TV and choose it. With Premium you change between your TVs with one tap.",
          ],
        },
        {
          id: "photo",
          question: "What does a photo of my own remote do?",
          answer: [
            "You take a photo of the remote that you know, and its buttons on the photo become the keys. The app finds the buttons by itself. One that it does not know asks what it does when you first press it. The photo stays on the phone. This is a part of Premium.",
          ],
          link: { label: "Use a photo of your own remote: the steps", product: "zivmo-remote", page: "help", hash: "photo" },
        },
        {
          id: "price",
          question: "Is Zivmo Remote free?",
          answer: [
            "The whole remote is free for every brand, with ads that never cover a key. Premium removes the ads and adds motion control, the photo of your own remote, one tap between several TVs, any number of shortcuts, and the remote as a widget. It is a weekly or yearly subscription, or a lifetime plan that is paid once.",
          ],
          link: { label: "Cancel, refund, withdraw", product: "zivmo-remote", page: "help", hash: "cancel" },
        },
        {
          id: "internet",
          question: "Does it work without the internet?",
          answer: [
            "The keys do. They go through your own network, so the phone and the TV need the same Wi-Fi, but no connection to the internet. Ads and a purchase need the internet.",
          ],
        },
        {
          id: "official",
          question: "Is Zivmo Remote an official app of LG or Samsung?",
          answer: [
            "No. It is an independent app of Argenext for several brands. The makers have apps of their own, for example LG ThinQ and Samsung SmartThings.",
          ],
        },
        {
          id: "iphone",
          question: "Is there a version for iPhone?",
          answer: [
            "Not yet. The Android app comes first, and an iPhone version for the App Store is planned.",
          ],
        },
        {
          id: "release",
          question: "When can I download Zivmo Remote?",
          answer: [
            "It is being tested and prepared for Google Play. There is no date yet. When it is out, the link will stand on the page of Zivmo Remote.",
          ],
          link: { label: "Zivmo Remote", product: "zivmo-remote" },
        },
        {
          id: "videos",
          question: "Can I also show the videos and photos on my phone on the TV?",
          answer: ["That is what our other app does: Zivmo plays the videos, photos and music of the phone on the TV."],
          link: { label: "Zivmo", product: "zivmo" },
        },
      ],
    },
    tr: {
      metaTitle: "Zivmo Kumanda: telefonu TV kumandası yapan uygulama",
      description:
        "Zivmo Kumanda, telefonu evdeki Wi-Fi üzerinden akıllı televizyonun kumandası yapan Android uygulamasıdır. LG webOS, Samsung, Google TV, Android TV ve Roku için hazırlanıyor; kızılötesi, ek cihaz ve hesap gerektirmez.",
      lead: "Zivmo Kumanda, telefonu evdeki Wi-Fi üzerinden televizyonun kumandası yapar. Telefonda kızılötesi, ek cihaz ve hesap gerekmez.",
      status: "Android uygulaması deneniyor ve Google Play için hazırlanıyor. Ardından App Store için bir iPhone sürümü planlanıyor.",
      does: [
        { name: "Bütün tuşlar", text: "Açma kapama, ses, kanal, oklar, rakamlar, kaynak seçimi ve renkli tuşlar: uygulama, televizyonun uygulamalara açtığı her tuşu gösterir." },
        { name: "Dokunmatik alan ve yazı", text: "Telefondaki parmak televizyondaki seçimi, LG'de ekrandaki oku gezdirir. Telefonda yazılan metin televizyonun arama alanına gelir. LG'de kelimeler doğrudan YouTube'da da aranabilir." },
        { name: "Televizyonun uygulamaları", text: "Televizyondaki uygulamalar telefondan bir dokunuşla açılır." },
        { name: "Kısayollar", text: "Bir site, uygulama, kanal veya art arda birkaç adım tek dokunuşla ya da dokunmatik alana çizilen bir işaretle açılır. Bir kısayol ücretsizdir." },
        { name: "Televizyonu açma", text: "Televizyonun ayarları izin veriyorsa telefon televizyonu da açar." },
        { name: "Hareketle yönetim", text: "Premium ile telefon bir işaret çubuğu gibi kullanılır: başparmak alandayken telefonu çevirmek yeterlidir." },
        { name: "Kendi kumandanın fotoğrafı", text: "Premium ile fotoğraf, tuşların kendisi olur. Uygulama düğmeleri telefonda bulur. Tanımadığı düğme, ilk basıldığında ne yaptığını sorar." },
        { name: "Ana ekranda kumanda", text: "Premium ile kumanda ana ekrana widget olarak da konur: ses, kanal, oklar ve kısayollar uygulama açılmadan çalışır." },
      ],
      how: {
        title: "İlk bağlantı",
        film: "allow",
        steps: [
          "Telefon ve televizyon aynı Wi-Fi'dadır. Uygulama bulduğu televizyonları listeler.",
          "Televizyon, telefonun kendisini yönetip yönetemeyeceğini sorar. LG ve Samsung ekranda onay ister, Google TV telefona yazılacak bir kod gösterir.",
          "Televizyon bir daha sormaz, tuşlar çalışır.",
        ],
      },
      facts: [
        {
          title: "Hangi televizyonlar",
          paragraphs: [
            "Zivmo Kumanda; LG webOS, 2016 ve sonrası Samsung, Google TV ve Android TV (birçok Sony, Philips, TCL ve Xiaomi modeli dahil) ile Roku için hazırlanıyor.",
            "Uygulama gerçek televizyonlarda hâlâ deneniyor. Doğrulanmış liste, uygulama yayınlandığında burada yer alacak. Ağa bağlanamayan televizyonlar kızılötesi kumanda ister.",
          ],
        },
        {
          title: "Gerekenler",
          paragraphs: [
            "Android 7.0 veya üstü bir telefon ve aynı Wi-Fi'da bir televizyon. Misafir ağı veya telefondaki VPN ikisini birbirinden ayırır.",
          ],
        },
        {
          title: "Ücretsiz ve Premium",
          paragraphs: [
            "Kumandanın tamamı her marka için ücretsizdir; reklam gösterilir. Reklam hiçbir tuşu kapatmaz ve hiçbir tuşun yanında durmaz.",
            "Premium reklamları kaldırır; hareketle yönetimi, kendi kumandanın fotoğrafını, televizyonlar arasında tek dokunuşla geçişi, sınırsız kısayolu ve ana ekran widget'ını açar. Haftalık veya yıllık aboneliktir, bir kez ödenen ömür boyu plan da vardır. Fiyat satın almadan önce uygulamada görünür.",
          ],
        },
        {
          title: "Veriler",
          paragraphs: [
            "Tuşlar ve yazılar telefondan doğrudan televizyona gider, kumandanın fotoğrafı, kısayollar ve çizimler telefonda kalır. YouTube'da veya televizyonun tarayıcısında yapılan aramayı televizyonun kendisi yapar. Ücretsiz sürüm Google AdMob reklamları gösterir; hangi verilerin kullanıldığı gizlilik politikasında yazar.",
          ],
        },
        {
          title: "Bağımsız uygulama",
          paragraphs: [
            "Zivmo Kumanda bir televizyon üreticisinin uygulaması değildir. Marka adları sahiplerine aittir ve yalnızca uygulamanın hangi televizyonlar için hazırlandığını belirtir.",
          ],
        },
      ],
      faqDescription: "Zivmo Kumanda hakkında yanıtlar: telefonu kumanda olarak kullanma, kaybolan kumanda, LG, Samsung, Google TV ve Roku, televizyonu açma, yazma, kısayollar, widget, ücret, Android ve iPhone.",
      faq: [
        {
          id: "phone-as-remote",
          question: "Telefonumu televizyon kumandası olarak kullanabilir miyim?",
          answer: [
            "Evet, televizyonunuz telefonla aynı Wi-Fi'da olan bir akıllı televizyonsa. Zivmo Kumanda televizyonu bulur, televizyon bir kez izin ister. Sonra telefonda televizyonun tuşları, dokunmatik alan ve klavye olur.",
          ],
          link: { label: "Animasyonlu yardım", product: "zivmo-remote", page: "help" },
        },
        {
          id: "lost-remote",
          question: "Televizyonun kumandasını kaybettim. Zivmo Kumanda işe yarar mı?",
          answer: [
            "Televizyon zaten Wi-Fi ağınıza bağlıysa evet. Google TV ekranda bir kod gösterir, kodu telefona yazarsınız; eski kumanda gerekmez. LG ve Samsung ilk seferde televizyonda onay ister. Eski kumanda yoksa bu onay için televizyonun USB girişine takılan bir fare veya klavyeyi deneyebilirsiniz.",
            "Televizyon henüz Wi-Fi'ya bağlı değilse bağlamak için bir kez kendi kumandası veya yedek bir kumanda gerekir.",
          ],
        },
        {
          id: "infrared",
          question: "Telefonda kızılötesi olması gerekir mi?",
          answer: [
            "Hayır. Tuşlar Wi-Fi üzerinden gider. Bu yüzden televizyonun aynı ağda olan bir akıllı televizyon olması gerekir, telefonu televizyona doğrultmak ise gerekmez.",
          ],
        },
        {
          id: "tvs",
          question: "Zivmo Kumanda hangi televizyonlar için hazırlanıyor?",
          answer: [
            "LG webOS, 2016 ve sonrası Samsung, Google TV ve Android TV (birçok Sony, Philips, TCL ve Xiaomi modeli dahil) ile Roku için. Uygulama gerçek televizyonlarda hâlâ deneniyor; doğrulanmış liste yayınla birlikte açıklanacak.",
          ],
        },
        {
          id: "switch-on",
          question: "Telefon televizyonu açabilir mi?",
          answer: [
            "Çoğu zaman evet. Televizyon açıkken bir kez bağlanın ve televizyonun ayarlarında telefonla açmaya izin verin. Derin uykudaki veya fişi çekili bir televizyon yalnızca kendi kumandasıyla ya da düğmesiyle açılır.",
          ],
          link: { label: "Televizyonu telefondan açma adımları", product: "zivmo-remote", page: "help", hash: "power" },
        },
        {
          id: "typing",
          question: "Telefondan televizyona yazı yazabilir miyim?",
          answer: [
            "Evet. Televizyonda bir arama alanı açıp telefonda yazın. Oklarla harf harf seçmekten hızlıdır.",
            "YouTube ve Netflix gibi bazı televizyon uygulamaları çoğu zaman kendi klavyesini çizer, telefon ona ulaşamaz. LG'de YouTube için uygulamada bir arama vardır: telefon kelimeleri gönderir, televizyon sonuçları açar.",
          ],
          link: { label: "Televizyona telefondan yazma adımları", product: "zivmo-remote", page: "help", hash: "type" },
        },
        {
          id: "shortcuts",
          question: "Televizyonda bir siteyi, uygulamayı veya kanalı tek dokunuşla açabilir miyim?",
          answer: [
            "Evet, kısayolla. Kısayol; televizyonun tarayıcısında bir siteyi, bir uygulamayı veya kanalı açar ya da art arda birkaç adımı yapar, örneğin uygulamayı açar, bekler, OK'a basar. Dokunmatik alana çizeceğiniz bir işareti de, örneğin Z harfini, ona bağlayabilirsiniz. Bir kısayol ücretsizdir, sınırsız kısayol Premium'a dahildir. Her televizyon telefondan site açılmasına izin vermez.",
          ],
          link: { label: "Kısayollar ve çizimler: adımlar", product: "zivmo-remote", page: "help", hash: "shortcuts" },
        },
        {
          id: "widget",
          question: "Ana ekran için TV kumandası widget'ı var mı?",
          answer: [
            "Evet, Android'de ve Premium ile. En küçük boyunda ses ve kanal vardır; büyüdükçe oklar, OK, geri, ana sayfa ve en çok üç kısayol eklenir. Tuşlar uygulama açılmadan çalışır. Bir aradan sonraki ilk tuş yaklaşık bir saniye sürebilir.",
          ],
          link: { label: "Ana ekranda kumanda: adımlar", product: "zivmo-remote", page: "help", hash: "widget" },
        },
        {
          id: "several",
          question: "Birden fazla televizyonu yönetebilir miyim?",
          answer: [
            "Evet. Ücretsiz sürümde diğer televizyonu arayıp seçersiniz. Premium ile televizyonlarınız arasında tek dokunuşla geçersiniz.",
          ],
        },
        {
          id: "photo",
          question: "Kendi kumandamın fotoğrafı ne işe yarar?",
          answer: [
            "Alışık olduğunuz kumandanın fotoğrafını çekersiniz, fotoğraftaki düğmeler tuş olur. Uygulama düğmeleri kendisi bulur. Tanımadığı düğme, ilk bastığınızda ne yaptığını sorar. Fotoğraf telefonda kalır. Bu özellik Premium'a dahildir.",
          ],
          link: { label: "Kendi kumandanın fotoğrafını kullanma adımları", product: "zivmo-remote", page: "help", hash: "photo" },
        },
        {
          id: "price",
          question: "Zivmo Kumanda ücretsiz mi?",
          answer: [
            "Kumandanın tamamı her marka için ücretsizdir; hiçbir tuşu kapatmayan reklamlar gösterilir. Premium reklamları kaldırır; hareketle yönetimi, kendi kumandanızın fotoğrafını, televizyonlar arasında tek dokunuşla geçişi, sınırsız kısayolu ve ana ekran widget'ını açar. Haftalık veya yıllık aboneliktir, bir kez ödenen ömür boyu plan da vardır.",
          ],
          link: { label: "İptal, iade ve cayma", product: "zivmo-remote", page: "help", hash: "cancel" },
        },
        {
          id: "internet",
          question: "İnternet olmadan çalışır mı?",
          answer: [
            "Tuşlar çalışır. Kendi ağınızdan geçtikleri için telefon ve televizyonun aynı Wi-Fi'da olması yeter, internet bağlantısı gerekmez. Reklamlar ve satın alma için internet gerekir.",
          ],
        },
        {
          id: "official",
          question: "Zivmo Kumanda, LG'nin veya Samsung'un resmi uygulaması mı?",
          answer: [
            "Hayır. Argenext'in birden fazla marka için hazırladığı bağımsız bir uygulamadır. Üreticilerin kendi uygulamaları vardır, örneğin LG ThinQ ve Samsung SmartThings.",
          ],
        },
        {
          id: "iphone",
          question: "iPhone sürümü var mı?",
          answer: ["Henüz yok. Önce Android uygulaması çıkacak, App Store için bir iPhone sürümü planlanıyor."],
        },
        {
          id: "release",
          question: "Zivmo Kumanda'yı ne zaman indirebilirim?",
          answer: [
            "Deneniyor ve Google Play için hazırlanıyor, henüz bir tarih yok. Yayınlandığında bağlantısı Zivmo Kumanda sayfasında yer alacak.",
          ],
          link: { label: "Zivmo Kumanda", product: "zivmo-remote" },
        },
        {
          id: "videos",
          question: "Telefondaki video ve fotoğrafları da televizyonda gösterebilir miyim?",
          answer: ["Bunu diğer uygulamamız yapar: Zivmo, telefondaki video, fotoğraf ve müziği televizyonda oynatır."],
          link: { label: "Zivmo", product: "zivmo" },
        },
      ],
    },
  },
};
