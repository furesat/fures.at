import type { Language } from "../../contexts/LanguageContext";
import { DEUTSCHDA_LINKS } from "../../data/deutschda";
import { MEINHOTEL_PATHS } from "../../data/meinhotel";
import { getPath } from "../../utils/routes";
import { REFERENCES } from "./references";
import type { ProductId } from "./types";

/** Own products are described in the language files (`products.items`); this is where they lead. */
export const PRODUCT_LINKS: Record<ProductId, { reference: string; paths?: Record<Language, string>; external?: string }> = {
  meinhotel: { reference: "meinhotel-pms", paths: MEINHOTEL_PATHS },
  singra: { reference: "singra" },
  nexus: { reference: "tfv-nexus" },
  deutschda: { reference: "deutsch-da", paths: DEUTSCHDA_LINKS },
  furesart: { reference: "furesart", external: "https://furesart.netlify.app/" },
};

export const PRODUCT_ORDER: readonly ProductId[] = ["meinhotel", "singra", "nexus", "deutschda", "furesart"];

/** Detail pages of Singra, TFV Nexus and FuresArt are written in German only. */
export function productLink(id: ProductId, language: Language): { to: string } | { href: string } | null {
  const link = PRODUCT_LINKS[id];
  if (link.paths) return { to: link.paths[language] };
  if (language === "de") return { to: `${getPath("de", "projects")}/${link.reference}` };
  return link.external ? { href: link.external } : null;
}

export interface Project {
  id: string;
  /** Where the other languages lead: the client's website or a static case page. */
  link: string;
  kind: "client" | "app" | "event";
  /** Taken offline for the German site at the owner's request; listed without a link. */
  archivedInGerman?: boolean;
  text: Record<Language, { name: string; description: string }>;
}

export const PROJECTS: readonly Project[] = [
  {
    id: "tourismus-foerder-verband",
    link: "https://tourismusverband.net/",
    kind: "client",
    text: {
      de: { name: "Tourismus Förder Verband", description: "Der Verband berät Österreichs Gastgeber und unterstützt sie bei der Digitalisierung. Fures Tech ist eines seiner Projekte." },
      en: { name: "Tourismus Förder Verband", description: "The association advises hosts in Austria and supports them with digitalisation. Fures Tech is one of its projects." },
      tr: { name: "Tourismus Förder Verband", description: "Dernek, Avusturya'daki konaklama işletmelerine danışmanlık verir ve dijitalleşmede destek olur. Fures Tech, projelerinden biridir." },
      ru: { name: "Tourismus Förder Verband", description: "Объединение консультирует австрийские гостиничные предприятия и помогает им с цифровизацией. Fures Tech — один из его проектов." },
    },
  },
  {
    id: "serakinci-platform",
    link: "/projeler/serakinci",
    kind: "client",
    text: {
      de: { name: "Serakıncı Produktkatalog", description: "Mehrsprachiger Katalog, der Produktdaten automatisch einliest. Fehlende Beschreibungen schreibt eine KI, ein Assistent hilft bei der Suche." },
      en: { name: "Serakıncı product catalogue", description: "Multilingual catalogue that imports product data automatically. An AI writes missing descriptions and an assistant helps with the search." },
      tr: { name: "Serakıncı ürün kataloğu", description: "Ürün verisini kendiliğinden alan çok dilli katalog. Eksik açıklamaları yapay zekâ yazar, aramada bir asistan yardım eder." },
      ru: { name: "Каталог Serakıncı", description: "Многоязычный каталог, который сам загружает данные о товарах. Недостающие описания пишет ИИ, в поиске помогает ассистент." },
    },
  },
  {
    id: "zuzumood",
    link: "https://www.zuzumood.com",
    kind: "client",
    text: {
      de: { name: "ZuzuMood", description: "Online-Shop einer Boutique in Texas, mit Kollektionen, eigenem Blog und Bestellabwicklung über Etsy." },
      en: { name: "ZuzuMood", description: "Online shop for a boutique in Texas, with collections, its own blog and order handling through Etsy." },
      tr: { name: "ZuzuMood", description: "Teksas'taki bir butiğin çevrim içi mağazası: koleksiyonlar, kendi blogu ve Etsy üzerinden sipariş." },
      ru: { name: "ZuzuMood", description: "Интернет-магазин бутика в Техасе: коллекции, собственный блог и заказы через Etsy." },
    },
  },
  {
    id: "hotel-agency-integration",
    link: "/projeler/hotel",
    kind: "client",
    text: {
      de: { name: "Sechs Hotels, ein Buchungsweg", description: "Bei Near East Hotels und Dorana Tourism haben wir sechs Hotels mit Agenturen und Vertriebskanälen verbunden." },
      en: { name: "Six hotels, one booking flow", description: "At Near East Hotels and Dorana Tourism we connected six hotels with agencies and sales channels." },
      tr: { name: "Altı otel, tek rezervasyon akışı", description: "Near East Hotels ve Dorana Tourism'de altı oteli acentelere ve satış kanallarına bağladık." },
      ru: { name: "Шесть отелей, один путь бронирования", description: "В Near East Hotels и Dorana Tourism мы связали шесть отелей с агентствами и каналами продаж." },
    },
  },
  {
    id: "icalt-2024",
    link: "/projeler/icalt",
    kind: "event",
    text: {
      de: { name: "ICALT 2024", description: "Organisation einer internationalen Fachkonferenz über digitales Lernen, gemeinsam mit Dorana Tourism." },
      en: { name: "ICALT 2024", description: "Organisation of an international conference on learning technologies, together with Dorana Tourism." },
      tr: { name: "ICALT 2024", description: "Öğrenme teknolojileri üzerine uluslararası bir kongrenin Dorana Tourism ile birlikte düzenlenmesi." },
      ru: { name: "ICALT 2024", description: "Организация международной конференции по технологиям обучения вместе с Dorana Tourism." },
    },
  },
  {
    id: "maria-alm-route-atlas",
    link: "https://inmariaalm.at",
    kind: "app",
    archivedInGerman: true,
    text: {
      de: { name: "in Maria Alm", description: "Routenatlas für die Region mit Filtern nach Jahreszeit und Interesse." },
      en: { name: "in Maria Alm", description: "Under construction: a route atlas for the region with filters by season and interest." },
      tr: { name: "in Maria Alm", description: "Yapım aşamasında: bölge için mevsime ve ilgiye göre süzülebilen rota atlası." },
      ru: { name: "in Maria Alm", description: "В разработке: атлас маршрутов региона с фильтрами по сезону и интересам." },
    },
  },
  {
    id: "fures-career-coach",
    link: "/kariyer.html",
    kind: "app",
    archivedInGerman: true,
    text: {
      de: { name: "Fures Karriere-Coach", description: "Hilft bei Lebenslauf, Anschreiben und Vorstellungsgespräch." },
      en: { name: "Fures Career Coach", description: "Helps with CVs, cover letters and interview practice." },
      tr: { name: "Fures Kariyer Koçu", description: "Özgeçmiş, ön yazı ve mülakat hazırlığında yardımcı olur." },
      ru: { name: "Fures Career Coach", description: "Помогает с резюме, сопроводительным письмом и подготовкой к собеседованию." },
    },
  },
  {
    id: "ai-detector",
    link: "/ai-content-detector/",
    kind: "app",
    archivedInGerman: true,
    text: {
      de: { name: "AI-Detector", description: "Untersucht Texte und Bilder auf Hinweise, dass sie von einer KI stammen." },
      en: { name: "AI Detector", description: "Checks texts and images for signs that they were made by an AI. It gives hints, not proof." },
      tr: { name: "AI Detector", description: "Metin ve görsellerde yapay zekâ izi arar. Kesin kanıt değil, ipucu verir." },
      ru: { name: "AI Detector", description: "Ищет в текстах и изображениях признаки работы ИИ. Даёт подсказки, а не доказательства." },
    },
  },
  {
    id: "cyprus-vacation-planner",
    link: "/projeler/aboutcyprus",
    kind: "app",
    archivedInGerman: true,
    text: {
      de: { name: "Zypern-Reiseplaner", description: "Stellt Tagespläne für Zypern nach Interessen, Budget und Wetter zusammen." },
      en: { name: "Cyprus trip planner", description: "Puts together day plans for Cyprus from interests, budget and weather." },
      tr: { name: "Kıbrıs tatil planlayıcı", description: "İlgi, bütçe ve havaya göre Kıbrıs için günlük plan hazırlar." },
      ru: { name: "Планировщик поездок по Кипру", description: "Составляет план по дням с учётом интересов, бюджета и погоды." },
    },
  },
  {
    id: "travel-ai-companion",
    link: "/projeler/travel",
    kind: "app",
    archivedInGerman: true,
    text: {
      de: { name: "Travel AI Companion", description: "Reisebegleiter zum Sprechen, der Orte auf einer 3D-Karte zeigt." },
      en: { name: "Travel AI Companion", description: "A travel companion you talk to. It shows places on a 3D map." },
      tr: { name: "Travel AI Companion", description: "Konuşarak kullanılan, yerleri 3B haritada gösteren seyahat yardımcısı." },
      ru: { name: "Travel AI Companion", description: "Голосовой помощник в путешествии, который показывает места на 3D-карте." },
    },
  },
  {
    id: "ankem",
    link: "/projects/ankem/",
    kind: "event",
    text: {
      de: { name: "40. ANKEM-Kongress", description: "Viertägiger Fachkongress über den vernünftigen Einsatz von Antibiotika, mit der Near East University und dem Verein ANKEM." },
      en: { name: "40th ANKEM congress", description: "Four-day medical congress on the sensible use of antibiotics, with Near East University and the ANKEM association." },
      tr: { name: "40. ANKEM Kongresi", description: "Akılcı antibiyotik kullanımı üzerine dört günlük kongre, Yakın Doğu Üniversitesi ve ANKEM derneğiyle." },
      ru: { name: "40-й конгресс ANKEM", description: "Четырёхдневный конгресс о разумном применении антибиотиков, вместе с Ближневосточным университетом и обществом ANKEM." },
    },
  },
  {
    id: "desam",
    link: "/projects/desam/",
    kind: "event",
    text: {
      de: { name: "DESAM Biotechnologie-Kongress", description: "Erster internationaler Biotechnologie-Kongress des Forschungsinstituts DESAM der Near East University." },
      en: { name: "DESAM biotechnology congress", description: "First international biotechnology congress of the DESAM research institute at Near East University." },
      tr: { name: "DESAM Biyoteknoloji Kongresi", description: "Yakın Doğu Üniversitesi DESAM araştırma enstitüsünün birinci uluslararası biyoteknoloji kongresi." },
      ru: { name: "Конгресс по биотехнологиям DESAM", description: "Первый международный конгресс по биотехнологиям института DESAM Ближневосточного университета." },
    },
  },
  {
    id: "drift",
    link: "/projects/drift/",
    kind: "event",
    text: {
      de: { name: "Drift-Tourismus in Nordzypern", description: "Drift-Camp im Juli 2025 mit der Drift NEU Racing School: Konzept, Unterkunft, Transfers und Rahmenprogramm." },
      en: { name: "Drift tourism in Northern Cyprus", description: "Drift camp in July 2025 with the Drift NEU Racing School: concept, accommodation, transfers and social programme." },
      tr: { name: "Kuzey Kıbrıs'ta drift turizmi", description: "Temmuz 2025'te Drift NEU Racing School ile drift kampı: konsept, konaklama, transfer ve sosyal program." },
      ru: { name: "Дрифт-туризм на Северном Кипре", description: "Дрифт-лагерь в июле 2025 года со школой Drift NEU: идея, проживание, трансферы и программа." },
    },
  },
  {
    id: "moe",
    link: "/projects/moe/",
    kind: "event",
    text: {
      de: { name: "MOE Open-Air-Bühne", description: "Veranstaltungsbetrieb einer Freiluftbühne mit 4.000 Plätzen: Konzerte, Theater und Sonderabende." },
      en: { name: "MOE open-air stage", description: "Running events at an open-air stage with 4,000 seats: concerts, theatre and special evenings." },
      tr: { name: "MOE Açık Hava Sahnesi", description: "4.000 kişilik açık hava sahnesinde etkinlik yönetimi: konser, tiyatro ve özel geceler." },
      ru: { name: "Открытая сцена MOE", description: "Проведение мероприятий на открытой сцене на 4000 мест: концерты, театр и особые вечера." },
    },
  },
  {
    id: "gymnastik",
    link: "/projects/Gymnastik/",
    kind: "event",
    text: {
      de: { name: "Gymnastik-Gala", description: "Gala „Republik bist du“ in der MOE Open Air Arena." },
      en: { name: "Gymnastics gala", description: "The gala “You are the Republic” at the MOE open-air arena." },
      tr: { name: "Cimnastik galası", description: "MOE Açık Hava Arenası'nda “Cumhuriyet sensin” galası." },
      ru: { name: "Гала-вечер гимнастики", description: "Гала «Республика — это ты» на открытой арене MOE." },
    },
  },
  {
    id: "abschlussfeier",
    link: "/projects/Abschluss/",
    kind: "event",
    text: {
      de: { name: "Abschlussfeier der Near East University", description: "Feier für über 960 Absolventinnen und Absolventen vor rund 5.000 Gästen." },
      en: { name: "Near East University graduation", description: "Ceremony for more than 960 graduates in front of about 5,000 guests." },
      tr: { name: "Yakın Doğu Üniversitesi mezuniyet töreni", description: "960'tan fazla mezun ve yaklaşık 5.000 konuk için tören." },
      ru: { name: "Выпускной Ближневосточного университета", description: "Церемония для более чем 960 выпускников и около 5000 гостей." },
    },
  },
];

export const isArchived = (project: Project, language: Language) => language === "de" && Boolean(project.archivedInGerman);

export function projectLink(project: Project, language: Language): { to: string } | { href: string } | null {
  if (isArchived(project, language)) return null;
  if (language === "de" && REFERENCES[project.id]) return { to: `${getPath("de", "projects")}/${project.id}` };
  return { href: project.link };
}
