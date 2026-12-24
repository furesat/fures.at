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
  kind: "client" | "app";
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
    kind: "client",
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
];

export const isArchived = (project: Project, language: Language) => language === "de" && Boolean(project.archivedInGerman);

export function projectLink(project: Project, language: Language): { to: string } | { href: string } | null {
  if (isArchived(project, language)) return null;
  if (language === "de" && REFERENCES[project.id]) return { to: `${getPath("de", "projects")}/${project.id}` };
  return { href: project.link };
}
