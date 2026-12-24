import type { Language } from "../contexts/LanguageContext";
import { deutschDaLanguage, type ScreenId } from "../data/deutschda";
import reception from "./img/meinhotel-rezeption.webp";
import dashboard from "./img/meinhotel-dashboard.webp";
import housekeeping from "./img/meinhotel-housekeeping.webp";
import furesart from "./img/furesart.webp";

/** Real screens: MeinHotel from the public demo hotel, Deutsch da! from its own landing page. */
export const MEINHOTEL_SHOTS = { reception, dashboard, housekeeping };
export const FURESART_SHOT = furesart;

const deutschda = import.meta.glob<string>("./img/deutschda/*.webp", { eager: true, import: "default" });

export const deutschdaShot = (screen: ScreenId, language: Language) =>
  deutschda[`./img/deutschda/${screen}-${deutschDaLanguage(language)}.webp`];
