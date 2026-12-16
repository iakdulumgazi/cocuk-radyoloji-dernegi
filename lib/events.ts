// Webinar / çevrimiçi toplantı verileri — hem Haberler sayfası hem ana sayfa
// önizlemesi buradan beslenir. Yeni etkinlik eklemek için diziye yeni bir
// nesne ekleyin (en yeni tarih en üstte).

export type Person = { name: string; affil?: string };

// Fotoğraf galerisi: thumb önizleme, src tam boy; w/h önizlemenin boyutu (düzen kayması olmasın diye).
export type GalleryPhoto = { src: string; thumb: string; w: number; h: number };

export type WebinarEvent = {
  slug: string;
  poster: string;
  date: string; // görünen tarih
  iso: string; // sıralama için YYYY-MM-DD
  time: string;
  topic: string; // ana başlık
  series: string; // toplantı serisi
  moderators: Person[];
  speakers: Person[];
  register: string; // kayıt linki (boşsa buton gösterilmez)
  kind?: "webinar" | "duyuru" | "kongre";
  body?: string; // duyuru metni
  pdf?: string; // duyuru PDF'i
  gallery?: GalleryPhoto[]; // fotoğraf galerisi
};

const turkradGallery: GalleryPhoto[] = [
  { src: "/events/turkrad-2026/01.jpg", thumb: "/events/turkrad-2026/01-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/02.jpg", thumb: "/events/turkrad-2026/02-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/03.jpg", thumb: "/events/turkrad-2026/03-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/04.jpg", thumb: "/events/turkrad-2026/04-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/05.jpg", thumb: "/events/turkrad-2026/05-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/06.jpg", thumb: "/events/turkrad-2026/06-t.jpg", w: 480, h: 640 },
  { src: "/events/turkrad-2026/07.jpg", thumb: "/events/turkrad-2026/07-t.jpg", w: 480, h: 640 },
  { src: "/events/turkrad-2026/08.jpg", thumb: "/events/turkrad-2026/08-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/09.jpg", thumb: "/events/turkrad-2026/09-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/10.jpg", thumb: "/events/turkrad-2026/10-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/11.jpg", thumb: "/events/turkrad-2026/11-t.jpg", w: 360, h: 640 },
  { src: "/events/turkrad-2026/12.jpg", thumb: "/events/turkrad-2026/12-t.jpg", w: 640, h: 360 },
  { src: "/events/turkrad-2026/13.jpg", thumb: "/events/turkrad-2026/13-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/14.jpg", thumb: "/events/turkrad-2026/14-t.jpg", w: 640, h: 360 },
  { src: "/events/turkrad-2026/15.jpg", thumb: "/events/turkrad-2026/15-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/16.jpg", thumb: "/events/turkrad-2026/16-t.jpg", w: 640, h: 480 },
  { src: "/events/turkrad-2026/17.jpg", thumb: "/events/turkrad-2026/17-t.jpg", w: 640, h: 480 },
];

const all: WebinarEvent[] = [
  {
    slug: "turkrad-2026-anilar",
    poster: "/events/turkrad-2026/01.jpg",
    date: "28 Kasım 2026",
    iso: "2026-11-28",
    time: "",
    topic: "TÜRKRAD 2026'dan Anılar",
    series: "47. Ulusal Radyoloji Kongresi · 24–28 Kasım 2026 · Pine Beach Kongre Merkezi, Belek-Antalya",
    moderators: [],
    speakers: [],
    register: "",
    kind: "kongre",
    gallery: turkradGallery,
    body:
      "47. Ulusal Radyoloji Kongresi TÜRKRAD 2026, 24–28 Kasım tarihlerinde Belek, Antalya'da " +
      "gerçekleştirildi. Kongre kapsamında derneğimizin Olağan Genel Kurul Toplantısı yapıldı; " +
      "pediatrik radyoloji oturumlarında değerli meslektaşlarımız birbirinden zengin sunumlarla " +
      "bilimsel programa katkı sağladı. Bilimsel içeriğin yanı sıra bir araya gelmenin keyfini de " +
      "yaşadığımız bu güzel günlerden kareleri sizlerle paylaşıyoruz. Kongreye katılan, oturumlarda " +
      "görev alan ve bu buluşmayı birlikte anlamlı kılan tüm meslektaşlarımıza teşekkür ederiz. " +
      "Bir sonraki buluşmada görüşmek dileğiyle.",
  },
  {
    slug: "olagan-genel-kurul-2026-sonuclari",
    poster: "/events/genel-kurul-sonuclari.jpg",
    date: "26 Kasım 2026",
    iso: "2026-11-26",
    time: "",
    topic: "Olağan Genel Kurul Sonuçları",
    series: "Çocuk Radyolojisi Derneği Yönetim Kurulu Duyurusu",
    moderators: [],
    speakers: [],
    register: "",
    kind: "duyuru",
    pdf: "/genel-kurul-2026-sonuclari.pdf",
    body:
      "Çocuk Radyolojisi Derneği Olağan Genel Kurul Toplantısı, 26 Kasım 2026 Perşembe günü " +
      "Pine Beach Belek Kongre Merkezi, Antalya'da yapılmıştır. Yapılan seçimler sonucunda aşağıda " +
      "adı geçen üyelerimiz görev almıştır. Yönetim Kurulu: Başkan Prof. Dr. Suat Fitoz, Başkan " +
      "Yardımcısı Prof. Dr. Meltem Ceyhan Bilgici, Genel Sekreter Doç. Dr. Zehra Filiz Karaman, " +
      "Sayman Doç. Dr. İsmail Akdulum, Üye Doç. Dr. Ercan Ayaz. Denetleme Kurulu: Prof. Dr. " +
      "Abdulhakim Coşkun, Prof. Dr. Berna Oğuz, Prof. Dr. Ahmet Sığırcı. Seçilen arkadaşlarımızı " +
      "tebrik eder, derneğimize hizmetlerinde başarılar dileriz. Genel Kurul'a katılan tüm " +
      "üyelerimize teşekkür ederiz.",
  },
  {
    slug: "olagan-genel-kurul-2026-yeni-duyuru",
    poster: "/events/genel-kurul-yeni-duyuru.jpg",
    date: "26 Kasım 2026",
    iso: "2026-11-26",
    time: "17:20",
    topic: "Olağan Genel Kurul Yeni Duyurusu",
    series: "Çocuk Radyolojisi Derneği Yönetim Kurulu Duyurusu",
    moderators: [],
    speakers: [],
    register: "",
    kind: "duyuru",
    pdf: "/genel-kurul-2026-yeni-duyuru.pdf",
    body:
      "Çocuk Radyolojisi Derneği Olağan Genel Kurulunun 24 Ekim 2026 Cumartesi günü saat 10.00'da " +
      "Erciyes Üniversitesi Tıp Fakültesi Çocuk Radyolojisi Bilim Dalı'nda yapılması planlanan " +
      "toplantısı, yeterli yasal çoğunluk sağlanamadığı için gerçekleştirilememiştir. İkinci toplantı " +
      "daha önce bildirildiği şekilde, 26 Kasım 2026 Perşembe günü saat 17.20'de Pine Beach Belek " +
      "Kongre Merkezi, Salon 3, Antalya adresinde nisapsız olarak yapılacaktır. Dernekler yasası " +
      "gereği Genel Kurul'da vekalet ile oy kullanılmamaktadır; bu nedenle toplantıda bizzat " +
      "bulunmanız gerekmektedir. Kimlik ibrazı zorunludur (nüfus cüzdanı, pasaport ve ehliyet " +
      "geçerlidir). Gündem maddeleri ektedir.",
  },
  {
    slug: "cumhuriyet-bayrami-2026",
    poster: "/events/cumhuriyet-bayrami.jpg",
    date: "29 Ekim 2026",
    iso: "2026-10-29",
    time: "",
    topic: "29 Ekim Cumhuriyet Bayramımız Kutlu Olsun",
    series: "Çocuk Radyolojisi Derneği Yönetim Kurulu Mesajı",
    moderators: [],
    speakers: [],
    register: "",
    kind: "duyuru",
    body:
      "Ulu Önder Mustafa Kemal Atatürk'ün bizlere emanet ettiği Cumhuriyetimiz, aydınlık " +
      "yarınlarımızın en güçlü teminatıdır. Cumhuriyetimizin 103. yılında, çağdaş, bilimsel ve " +
      "özgür bir gelecek için azim ve inançla çalışmaya devam ediyoruz. 29 Ekim Cumhuriyet " +
      "Bayramımız kutlu olsun.",
  },
  {
    slug: "olagan-genel-kurul-2026",
    poster: "/events/genel-kurul.jpg",
    date: "24 Ekim 2026",
    iso: "2026-10-24",
    time: "10:00",
    topic: "Olağan Genel Kurul Toplantısı",
    series: "Çocuk Radyolojisi Derneği Yönetim Kurulu Duyurusu",
    moderators: [],
    speakers: [],
    register: "",
    kind: "duyuru",
    pdf: "/genel-kurul-2026.pdf",
    body:
      "Derneğimizin Olağan Genel Kurul Toplantısı 24 Ekim 2026 Cumartesi günü saat 10.00'da " +
      "Erciyes Üniversitesi Tıp Fakültesi Çocuk Radyolojisi Bilim Dalı'nda aşağıdaki gündem " +
      "maddeleri ile yapılacaktır. Bu toplantıda yeterli yasal çoğunluk sağlanamadığı takdirde " +
      "ikinci toplantı, çoğunluk aranmaksızın 26 Kasım 2026 Perşembe günü saat 17.20'de " +
      "Pine Beach Belek Kongre Merkezi, Salon 3, Antalya adresinde gerçekleştirilecektir. " +
      "Dernekler Kanunu gereği Genel Kurul'da vekaletle oy kullanılamamaktadır; toplantıya " +
      "bizzat katılmanız ve kimlik ibraz etmeniz gerekmektedir.",
  },
  {
    slug: "cocuklarda-snik-goruntuleme",
    poster: "/events/snik.jpg",
    date: "17 Eylül 2026",
    iso: "2026-09-17",
    time: "19:30",
    topic: "Çocuklarda Sensörinöral İşitme Kaybında Görüntüleme: Sendromik SNİK için İpuçları",
    series: "TRD Pediatrik Radyoloji Eğitim ve Bilimsel Araştırma Grubu Çevrim İçi Toplantısı",
    moderators: [
      { name: "Prof. Dr. Ömer Suat Fitoz", affil: "Ankara Üniversitesi Tıp Fakültesi, Radyoloji Anabilim Dalı" },
    ],
    speakers: [
      { name: "Dr. Öğr. Üyesi Seda Kaynak Şahap", affil: "Ankara Üniversitesi Tıp Fakültesi, Radyoloji Anabilim Dalı" },
    ],
    register: "https://serenaslive.zoom.us/webinar/register/WN_-3BebVg3TK22cw1RXeZghw#/registration",
  },
  {
    slug: "pediatrik-ards",
    poster: "/events/ards.jpg",
    date: "16 Haziran 2026",
    iso: "2026-06-16",
    time: "19:30",
    topic: "Olgularla Pediatrik ARDS'de Tanı ve Ayırıcı Tanı",
    series: "TRD Pediatrik Radyoloji Eğitim ve Bilimsel Araştırma Grubu Çevrimiçi Toplantısı",
    moderators: [
      { name: "Prof. Dr. Meltem Ceyhan Bilgici", affil: "Ondokuz Mayıs Üniversitesi Tıp Fakültesi Radyoloji Anabilim Dalı" },
    ],
    speakers: [
      { name: "Doç. Dr. Derya Bako", affil: "Ondokuz Mayıs Üniversitesi Tıp Fakültesi Radyoloji Anabilim Dalı" },
    ],
    register: "",
  },
  {
    slug: "yenidogan-akciger",
    poster: "/events/yenidogan.jpg",
    date: "14 Mayıs 2026",
    iso: "2026-05-14",
    time: "20:00",
    topic: "Yenidoğan Akciğer Hastalıklarında Klinik–Radyoloji Diyaloğu",
    series: "Çocuk Radyolojisi Derneği Sürekli Eğitim Toplantıları",
    moderators: [],
    speakers: [
      { name: "Prof. Dr. Mustafa Ali Akın", affil: "Ondokuz Mayıs Üniversitesi Çocuk Sağlığı ve Hastalıkları AD, Yenidoğan Bilim Dalı" },
      { name: "Doç. Dr. Ali Yıkılmaz", affil: "McMaster University, Department of Medical Imaging, Hamilton, Kanada" },
    ],
    register: "",
  },
  {
    slug: "minik-hastalar-buyuk-aciller",
    poster: "/events/aciller.jpg",
    date: "22 Nisan 2026",
    iso: "2026-04-22",
    time: "19:30",
    topic: "Minik Hastalar Büyük Aciller",
    series: "TRD Acil Radyoloji Eğitim ve Bilimsel Araştırma Grubu Çevrimiçi Toplantısı",
    moderators: [
      { name: "Doç. Dr. Çiğdem Üner", affil: "Ankara Etlik Şehir Hastanesi Çocuk Radyoloji Kliniği" },
    ],
    speakers: [
      { name: "Doç. Dr. Çiğdem Üner", affil: "Ankara Etlik Şehir Hastanesi Çocuk Radyoloji Kliniği" },
      { name: "Doç. Dr. H. Gökçe Çınar", affil: "Ankara Etlik Şehir Hastanesi Çocuk Radyoloji Kliniği" },
      { name: "Uzm. Dr. Şükriye Yılmaz", affil: "Ankara Etlik Şehir Hastanesi Çocuk Radyoloji Kliniği" },
      { name: "Uzm. Dr. Bilgesu Arıkan Ergün", affil: "Ankara Etlik Şehir Hastanesi Çocuk Radyoloji Kliniği" },
    ],
    register: "",
  },
  {
    slug: "kore-pediatrik-radyoloji",
    poster: "/events/kore.jpg",
    date: "11 Nisan 2026",
    iso: "2026-04-11",
    time: "20:00",
    topic: "Kore ve Kore'de Pediatrik Radyoloji ile İlgili Deneyimlerim",
    series: "Çocuk Radyolojisi Derneği Sürekli Eğitim Toplantıları",
    moderators: [
      { name: "Doç. Dr. Evrim Özmen", affil: "Koç Üniversitesi Tıp Fakültesi, Radyoloji AD, İstanbul" },
    ],
    speakers: [
      { name: "Prof. Dr. Figen Palabıyık", affil: "Sağlık Bilimleri Üniversitesi, Hamidiye Tıp Fakültesi, Bakırköy Dr. Sadi Konuk SUAM, İstanbul" },
    ],
    register: "",
  },
  {
    slug: "pediatrik-karaciger-tumorleri",
    poster: "/events/karaciger.jpg",
    date: "9 Nisan 2026",
    iso: "2026-04-09",
    time: "19:30",
    topic: "Pediatrik Karaciğer Tümörleri",
    series: "TRD Pediatrik Radyoloji Eğitim ve Bilimsel Araştırma Grubu Çevrimiçi Toplantısı",
    moderators: [
      { name: "Prof. Dr. Mithat Haliloğlu", affil: "Hacettepe Üniversitesi Tıp Fakültesi Çocuk Radyolojisi Bilim Dalı" },
    ],
    speakers: [
      { name: "Prof. Dr. H. Nursun Özcan", affil: "Hacettepe Üniversitesi Tıp Fakültesi Çocuk Radyolojisi Bilim Dalı" },
    ],
    register: "",
  },
];

export const events: WebinarEvent[] = [...all].sort((a, b) => b.iso.localeCompare(a.iso));

// ---- İngilizce çeviriler ----
// Yeni etkinlik eklerken buraya da aynı slug ile İngilizce metin eklenir;
// eklenmezse İngilizce sayfada Türkçe metin gösterilir.
type EventEn = { topic: string; series: string; body?: string };

const eventsEn: Record<string, EventEn> = {
  "turkrad-2026-anilar": {
    topic: "Memories from TÜRKRAD 2026",
    series: "47th National Radiology Congress · 24–28 November 2026 · Pine Beach Congress Center, Belek-Antalya",
    body:
      "The 47th National Radiology Congress, TÜRKRAD 2026, was held in Belek, Antalya, on 24–28 November. " +
      "Our society's Ordinary General Assembly took place during the congress, and our esteemed colleagues " +
      "enriched the scientific program with excellent presentations in the pediatric radiology sessions. " +
      "Alongside the scientific content, we also enjoyed coming together, and we are glad to share some " +
      "moments from these lovely days with you. We thank all colleagues who attended the congress, took part " +
      "in the sessions and made this gathering meaningful together. We look forward to seeing you at the next one.",
  },
  "olagan-genel-kurul-2026-sonuclari": {
    topic: "Ordinary General Assembly Results",
    series: "Announcement of the Board of the Turkish Society of Pediatric Radiology",
    body:
      "The Ordinary General Assembly of the Turkish Society of Pediatric Radiology was held on Thursday, " +
      "26 November 2026 at Pine Beach Belek Congress Center, Antalya. As a result of the elections, the " +
      "following members have been elected. Board of Directors: President Prof. Dr. Suat Fitoz, Vice " +
      "President Prof. Dr. Meltem Ceyhan Bilgici, General Secretary Assoc. Prof. Dr. Zehra Filiz Karaman, " +
      "Treasurer Assoc. Prof. Dr. İsmail Akdulum, Member Assoc. Prof. Dr. Ercan Ayaz. Audit Board: Prof. Dr. " +
      "Abdulhakim Coşkun, Prof. Dr. Berna Oğuz, Prof. Dr. Ahmet Sığırcı. We congratulate our elected " +
      "colleagues and wish them success in their service to our society. We thank all members who " +
      "attended the General Assembly.",
  },
  "olagan-genel-kurul-2026-yeni-duyuru": {
    topic: "New Announcement: Ordinary General Assembly",
    series: "Announcement of the Board of the Turkish Society of Pediatric Radiology",
    body:
      "The Ordinary General Assembly of the Turkish Society of Pediatric Radiology, planned for Saturday, 24 October 2026 " +
      "at 10:00 at the Erciyes University Faculty of Medicine, Division of Pediatric Radiology, could not be held " +
      "because the required legal quorum was not reached. As announced earlier, the second meeting will be held " +
      "without a quorum requirement on Thursday, 26 November 2026 at 17:20 at Pine Beach Belek Congress Center, " +
      "Hall 3, Antalya. Under the Law on Associations, proxy voting is not permitted at the General Assembly; " +
      "therefore you must attend in person. Presenting identification is mandatory (ID card, passport and " +
      "driver's license are valid). The agenda items are attached.",
  },
  "cumhuriyet-bayrami-2026": {
    topic: "Happy Republic Day, 29 October",
    series: "Message from the Board of the Turkish Society of Pediatric Radiology",
    body:
      "The Republic, entrusted to us by the great leader Mustafa Kemal Atatürk, is the strongest guarantee of " +
      "our bright future. In the 103rd year of our Republic, we continue to work with determination and faith " +
      "for a modern, scientific and free future. Happy Republic Day, 29 October.",
  },
  "olagan-genel-kurul-2026": {
    topic: "Ordinary General Assembly Meeting",
    series: "Announcement of the Board of the Turkish Society of Pediatric Radiology",
    body:
      "The Ordinary General Assembly of our society will be held on Saturday, 24 October 2026 at 10:00 at the " +
      "Erciyes University Faculty of Medicine, Division of Pediatric Radiology, with the agenda items listed " +
      "below. If the required legal quorum is not reached at this meeting, the second meeting will be held " +
      "without a quorum requirement on Thursday, 26 November 2026 at 17:20 at Pine Beach Belek Congress Center, " +
      "Hall 3, Antalya. Under the Law on Associations, proxy voting is not permitted at the General Assembly; " +
      "you must attend in person and present identification.",
  },
  "cocuklarda-snik-goruntuleme": {
    topic: "Imaging in Sensorineural Hearing Loss in Children: Clues for Syndromic Hearing Loss",
    series: "TRD Pediatric Radiology Education and Research Group Online Meeting",
  },
  "pediatrik-ards": {
    topic: "Diagnosis and Differential Diagnosis in Pediatric ARDS with Cases",
    series: "TRD Pediatric Radiology Education and Research Group Online Meeting",
  },
  "yenidogan-akciger": {
    topic: "Clinical–Radiological Dialogue in Neonatal Lung Diseases",
    series: "Turkish Society of Pediatric Radiology Continuing Education Meetings",
  },
  "minik-hastalar-buyuk-aciller": {
    topic: "Little Patients, Big Emergencies",
    series: "TRD Emergency Radiology Education and Research Group Online Meeting",
  },
  "kore-pediatrik-radyoloji": {
    topic: "Korea and My Experiences with Pediatric Radiology in Korea",
    series: "Turkish Society of Pediatric Radiology Continuing Education Meetings",
  },
  "pediatrik-karaciger-tumorleri": {
    topic: "Pediatric Liver Tumors",
    series: "TRD Pediatric Radiology Education and Research Group Online Meeting",
  },
};

const affilEn: Record<string, string> = {
  "Ankara Üniversitesi Tıp Fakültesi, Radyoloji Anabilim Dalı": "Ankara University Faculty of Medicine, Department of Radiology",
  "Ondokuz Mayıs Üniversitesi Tıp Fakültesi Radyoloji Anabilim Dalı": "Ondokuz Mayıs University Faculty of Medicine, Department of Radiology",
  "Ondokuz Mayıs Üniversitesi Çocuk Sağlığı ve Hastalıkları AD, Yenidoğan Bilim Dalı":
    "Ondokuz Mayıs University, Department of Pediatrics, Division of Neonatology",
  "McMaster University, Department of Medical Imaging, Hamilton, Kanada": "McMaster University, Department of Medical Imaging, Hamilton, Canada",
  "Ankara Etlik Şehir Hastanesi Çocuk Radyoloji Kliniği": "Ankara Etlik City Hospital, Pediatric Radiology Clinic",
  "Koç Üniversitesi Tıp Fakültesi, Radyoloji AD, İstanbul": "Koç University School of Medicine, Department of Radiology, Istanbul",
  "Sağlık Bilimleri Üniversitesi, Hamidiye Tıp Fakültesi, Bakırköy Dr. Sadi Konuk SUAM, İstanbul":
    "University of Health Sciences, Hamidiye Faculty of Medicine, Bakırköy Dr. Sadi Konuk Training and Research Hospital, Istanbul",
  "Hacettepe Üniversitesi Tıp Fakültesi Çocuk Radyolojisi Bilim Dalı": "Hacettepe University Faculty of Medicine, Division of Pediatric Radiology",
};

export function translateAffil(affil: string | undefined, lang: "tr" | "en"): string | undefined {
  if (!affil || lang === "tr") return affil;
  return affilEn[affil] ?? affil;
}

// İngilizce görünümde metinleri çevrilmiş etkinlik döndürür (çevirisi yoksa Türkçe kalır).
export function localizeEvent(e: WebinarEvent, lang: "tr" | "en"): WebinarEvent {
  if (lang === "tr") return e;
  const t = eventsEn[e.slug];
  return t ? { ...e, topic: t.topic, series: t.series, body: t.body ?? e.body } : e;
}
