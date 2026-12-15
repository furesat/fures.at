// German case studies, based on the existing project catalogue and legacy presentations.
// Keep actual product/demo URLs separate from the Fures Tech reference routes.
export type GermanReference = {
  category: string;
  sections: { title: string; description: string }[];
  visit?: { href: string; label: string };
};

export const GERMAN_REFERENCES: Record<string, GermanReference> = {
  "tourismus-foerder-verband": {
    category: "Tourismus & Digitalisierung",
    sections: [
      { title: "Der Verband", description: "Fures Tech ist ein Projekt von Tourismus Förder Verband. Im Mittelpunkt stehen österreichische Beherbergungs- und Tourismusbetriebe." },
      { title: "Beratung und digitale Unterstützung", description: "Die Arbeit verbindet die Anforderungen von Gastgebern mit Beratung und digitalen Lösungen für den Tourismus." },
    ],
    visit: { href: "https://tourismusverband.net/", label: "Website des Verbands" },
  },
  "serakinci-platform": {
    category: "Automatisierung & Webentwicklung",
    sections: [
      { title: "Zielsetzung", description: "Ein digitaler Produktkatalog, der Produkte international auffindbar macht und die Marke durch strukturierte, mehrsprachige Inhalte präsentiert." },
      { title: "Automatisierter Datenfluss", description: "Ein Puppeteer-basierter Datenabruf erfasst Produktnamen, Beschreibungen, Kategorien und Bildverweise. Die Daten werden als JSON für die statische Seitengenerierung aufbereitet." },
      { title: "KI und Mehrsprachigkeit", description: "Fehlende Beschreibungen werden mit Gemini erstellt; vorhandene manuelle Inhalte bleiben erhalten. Die Plattform unterstützt Deutsch, Englisch und Türkisch." },
      { title: "Statische Architektur & SEO", description: "Vorgenerierte Produktseiten mit strukturierten URLs, Metadaten, JSON-LD und Open Graph. Kategorien, Marken und Filter unterstützen die Navigation durch den Katalog." },
      { title: "Produktberatung", description: "Ein KI-Assistent greift auf die strukturierten Produktdaten zu, um passende Katalogeinträge zu finden und Produktinformationen zusammenzufassen." },
      { title: "Projektverantwortung", description: "Furkan Yonat: technische Architektur, KI-Integration, Datenautomatisierung und SEO. Gülben Eser: Design, Inhaltskontrolle, Sprachprüfung, UX und Projektkoordination." },
    ],
    visit: { href: "https://www.serakinci.com", label: "Produktplattform besuchen" },
  },
  "zuzumood": {
    category: "E-Commerce",
    sections: [
      { title: "Boutique-Store", description: "Ein auf die Produktentdeckung und den Einkauf ausgerichteter Online-Store für ZuzuMood in Texas." },
      { title: "Shop-Struktur", description: "Kategorien und Kollektionen strukturieren das Sortiment. Ein täglicher Blog ergänzt den Store um redaktionelle Inhalte." },
      { title: "Fulfillment", description: "Die Shop-Konzeption berücksichtigt eine Etsy-zentrierte Abwicklung." },
    ],
    visit: { href: "https://www.zuzumood.com", label: "Shop besuchen" },
  },
  "maria-alm-route-atlas": {
    category: "Tourismus · In Umsetzung",
    sections: [
      { title: "Digitaler Entdeckungsatlas", description: "Ein digitales Angebot für Maria Alm, das die Entdeckung der Region mit passenden Routen und saisonalen Informationen verbindet." },
      { title: "Geplante Funktionen", description: "Intelligente Routenfilter, Saisonwelten sowie Nacht- und Foto-Erlebnisse erleichtern die Auswahl passender Aktivitäten." },
      { title: "KI-gestützte Tagesplanung", description: "Ein Tagesplaner soll die Auswahl von Erlebnissen zu individuellen Vorschlägen verbinden. Das Projekt befindet sich in Umsetzung." },
    ],
    visit: { href: "https://inmariaalm.at", label: "Projektwebsite besuchen" },
  },
  "fures-career-coach": {
    category: "KI & Karriere",
    sections: [
      { title: "Bewerbungsunterlagen", description: "KI-gestützte Unterstützung beim Erstellen und Überarbeiten von Lebenslauf und Anschreiben." },
      { title: "Interviewtraining", description: "Vorbereitung auf Bewerbungsgespräche und praktische Unterstützung bei der sprachlichen Weiterentwicklung." },
    ],
    visit: { href: "/kariyer/", label: "Karriere-Coach öffnen" },
  },
  "ai-detector": {
    category: "KI & Inhaltsanalyse",
    sections: [
      { title: "Text- und Bildanalyse", description: "Die Anwendung untersucht Texte und Bilder auf mögliche Hinweise auf KI-generierte Inhalte." },
      { title: "Auswertung & Überarbeitung", description: "Analyseberichte und Funktionen zur sprachlichen Überarbeitung unterstützen die Bewertung von Inhalten. Ein KI-Detektor kann die Urheberschaft nicht sicher beweisen." },
    ],
    visit: { href: "/ai-content-detector/", label: "AI-Detector öffnen" },
  },
  "cyprus-vacation-planner": {
    category: "Tourismus & KI",
    sections: [
      { title: "Individuelle Reiseplanung", description: "Reiseziele, Reisedauer, Interessen, Budget und Wetterinformationen fließen in personalisierte Tagesvorschläge ein." },
      { title: "Karten und Kontext", description: "Gemini und Google Maps ergänzen die Planung mit Ortsinformationen, etwa zu Stränden, Bergdörfern, Gastronomie und Kultur." },
      { title: "Mehrsprachige Interaktion", description: "Sprach- und Chatfunktionen sowie schnelle Auswahlmöglichkeiten helfen bei der Planung und Anpassung der Reise." },
      { title: "Reiseplan zum Mitnehmen", description: "Druckbare Reisepläne und PDF-Export unterstützen die Abstimmung mit Mitreisenden." },
      { title: "Technische Umsetzung", description: "React und TypeScript bilden die Oberfläche; Gemini liefert KI-Unterstützung, Google Places und Karteninformationen ergänzen den Reisekontext." },
    ],
    visit: { href: "/aboutcyprus/", label: "Reiseplaner öffnen" },
  },
  "travel-ai-companion": {
    category: "Tourismus & KI",
    sections: [
      { title: "Ein interaktiver Reisebegleiter", description: "Sprach- und Texteingaben ermöglichen eine individuelle Reiseplanung. Vorgeschlagene Orte erscheinen auf einer fotorealistischen 3D-Karte." },
      { title: "Echtzeit-Interaktion", description: "Gemini Live verarbeitet die Unterhaltung, während Google Maps die räumliche Darstellung der Reisevorschläge übernimmt." },
      { title: "Technische Architektur", description: "React, TypeScript, Gemini Live, Google Maps Photorealistic 3D Maps, Places und Geocoding bilden die Grundlage. Zustand verwaltet Chatverlauf, Kartenmarker und Einstellungen." },
    ],
    visit: { href: "/travel/", label: "Live-Demo öffnen" },
  },
  "hotel-agency-integration": {
    category: "Hotellerie & Prozessintegration",
    sections: [
      { title: "Ausgangslage", description: "Im Rahmen der Tätigkeit bei Near East Hotels und Dorana Tourism wurden sechs Hotels mit Agenturprozessen und externen Vertriebspartnern verbunden." },
      { title: "Hotel- und Agenturprozesse", description: "Interne Buchungskreisläufe, kombinierte Reiseangebote und eine zentralisierte Verwaltung von Verkaufskanälen, Preisen und Verfügbarkeiten standen im Mittelpunkt." },
      { title: "PMS & Vertrieb", description: "Einführung von ElektraWeb PMS, Schulung der Mitarbeitenden, Rechnungs- und Kassenprozesse sowie Anbindung von Online-Vertriebskanälen." },
      { title: "Qualität und Gästeservice", description: "Mystery Shopping, Gästebefragungen und Bewertungsanalysen wurden zur Identifikation operativer Verbesserungen eingesetzt." },
      { title: "Agenturmanagement", description: "Buchungsmanagement, individuelle Reiseangebote, internationale Partnerkommunikation sowie Organisation von Veranstaltungen und Transfers." },
    ],
  },
  "icalt-2024": {
    category: "Kongress & Eventmanagement",
    sections: [
      { title: "Die Konferenz", description: "Die 24. International Conference on Advanced Learning Technologies fand 2024 an der Near East University statt. Dorana Tourism unterstützte die Organisation." },
      { title: "Logistik und Koordination", description: "Furkan Yonat verantwortete die Logistikplanung, den Empfang internationaler Akademiker, Transfers, Unterkunftskoordination und technischen Support." },
      { title: "Akademische Betreuung", description: "Gülben Eser unterstützte die Präsentations- und Workshopplanung, die Koordination paralleler Sitzungen, Sprachunterstützung und Social-Media-Inhalte." },
      { title: "Thematische Schwerpunkte", description: "Digitale Lernplattformen, KI und maschinelles Lernen, VR/AR, Lernanalysen sowie spielerische und interaktive Lernansätze." },
      { title: "Internationale Zusammenarbeit", description: "Die Veranstaltungsorganisation verband die akademischen Gastgeber mit internationalen Teilnehmern und koordinierte technische, logistische und mehrsprachige Dienstleistungen." },
    ],
    visit: { href: "https://2024.icalt.org/", label: "Konferenzwebsite besuchen" },
  },
};
