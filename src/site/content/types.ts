export interface Titled { title: string; text: string }

export interface DayMoment {
  time: string;
  title: string;
  text: string;
  ai: string;
  you: string;
}

export interface ProductText { name: string; text: string; state: string; more: string }

export interface PersonText { name: string; role: string; text: string }

export interface PageMeta { title: string; description: string }

export type ProductId = "meinhotel" | "singra" | "nexus" | "deutschda" | "furesart";

export interface SiteContent {
  meta: Record<
    "home" | "services" | "about" | "team" | "work" | "faq" | "contact" | "blog" | "campaigns" | "notFound",
    PageMeta
  >;
  organisation: string;
  nav: {
    home: string; services: string; work: string; about: string; team: string; faq: string; blog: string;
    campaigns: string; contact: string; privacy: string; cookies: string; legal: string; imprint: string;
    talk: string; menu: string; close: string; language: string; toDark: string; toLight: string; skip: string;
    breadcrumb: string;
  };
  hero: { title: string; text: string; primary: string; secondary: string; picture: string };
  day: {
    title: string; intro: string; aiLabel: string; youLabel: string;
    moments: [DayMoment, DayMoment, DayMoment, DayMoment, DayMoment];
    mail: { from: string; question: string; draftLabel: string; draft: string; send: string; change: string };
    chat: { ask1: string; answer1: string; ask2: string; answer2: string };
    rooms: { label: string; rows: { room: string; note: string; state: string }[] };
    post: { alt: string; link: string };
    evening: { ask: string; answer: string; source: string };
  };
  products: { title: string; intro: string; items: Record<ProductId, ProductText>; all: string };
  services: {
    title: string; intro: string; more: string;
    items: { title: string; text: string; tasks: string[]; result: string }[];
    tasksLabel: string; resultLabel: string;
  };
  start: { title: string; steps: Titled[] };
  rules: { title: string; items: Titled[] };
  closing: { title: string; text: string; button: string };
  about: { title: string; lead: string; paragraphs: string[]; whereTitle: string; where: string };
  team: { title: string; intro: string; people: PersonText[]; profile: string };
  faq: { title: string; items: { q: string; a: string }[] };
  work: {
    title: string; intro: string; own: string; clients: string; apps: string; events: string; eventsNote: string; archived: string;
    open: string; visit: string; all: string; details: string; similarTitle: string; similarText: string;
    missing: string;
  };
  contact: {
    title: string; intro: string; phone: string; email: string; office: string; officeText: string;
    second: string; secondText: string; appointment: string; appointmentText: string;
  };
  form: {
    name: string; email: string; phone: string; company: string; date: string; dateHint: string;
    message: string; messageHint: string; submit: string; sending: string; thanks: string; success: string;
    error: string; privacy: string; preferredDate: string; preferredTime: string; timeHint: string;
    topic: string; submitAppointment: string; successAppointment: string; optional: string;
  };
  blog: { title: string; intro: string; empty: string; more: string; back: string; missing: string };
  campaigns: { title: string; intro: string };
  footer: { line: string; project: [string, string]; instagram: string; rights: string };
  notFound: { title: string; text: string; home: string };
  product: { demo: string; screens: string };
}
