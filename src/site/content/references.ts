import type { Titled } from "./types";

/**
 * German detail pages under /de/referenzen/:id.
 * Every statement describes what exists today; plans are named as plans.
 */
export interface Reference {
  category: string;
  name: string;
  lead: string;
  status?: string;
  sections: Titled[];
  visit?: { href: string; label: string };
}

export const REFERENCES: Record<string, Reference> = {
  singra: {
    category: "Eigenes Produkt",
    name: "Singra",
    lead: "Eine KI-Zentrale für den Mac: Mehrere KI-Modelle arbeiten in einem Raum zusammen, teilen ein Gedächtnis und erledigen Aufgaben, statt nur Fragen zu beantworten.",
    status: "Singra läuft bei Fures Tech im täglichen Betrieb und wird laufend weiterentwickelt. Es gibt noch keine öffentliche Version.",
    sections: [
      { title: "Ein Raum für mehrere Modelle", text: "ChatGPT, Claude, Gemini, GitHub Copilot und lokale Modelle sitzen im selben Gespräch. Sie gehen aufeinander ein, widersprechen und ergänzen sich. Sie bestimmen, wer antwortet, und können jederzeit unterbrechen." },
      { title: "Vorhandene Abos statt neuer Rechnungen", text: "Singra nutzt die KI-Abonnements, die man ohnehin hat. Eine zusätzliche Abrechnung pro Anfrage ist nicht nötig. Die Nutzungsgrenzen der Anbieter gelten weiter." },
      { title: "Ein Gedächtnis, das bleibt", text: "Entscheidungen, Fehler und Lösungswege werden auf dem eigenen Rechner gespeichert und bei Bedarf wiedergefunden. So beginnt nicht jedes Gespräch bei null." },
      { title: "Arbeiten am Rechner", text: "Singra kann Programme bedienen, Dateien ordnen und Projekte prüfen. Ein Not-Halt beendet alles auf einmal." },
      { title: "Software schreiben lassen", text: "Im Entwicklungsraum schreiben die Modelle Code in einer getrennten Kopie, prüfen ihn und starten ihn zur Probe. Erst danach kommt eine Änderung ins Projekt." },
      { title: "Social Media mit Quelle", text: "Singra sucht Nachrichten, schreibt den Beitrag, prüft ihn gegen die Quelle und gestaltet das Bild. Veröffentlicht wird nur, was freigegeben ist oder innerhalb festgelegter Regeln liegt. So entsteht unser Instagram-Kanal." },
      { title: "Unterwegs über Telegram", text: "Fragen, Freigaben und Ergebnisse kommen aufs Handy. Fremde erreichen über den Bot keine Werkzeuge." },
      { title: "Was den Rechner verlässt", text: "Archiv und Gedächtnis liegen lokal. An einen Anbieter geht nur, was für die jeweilige Anfrage gebraucht wird. Private Räume bleiben für andere Modelle unsichtbar." },
    ],
  },
  "tfv-nexus": {
    category: "Eigenes Produkt",
    name: "TFV Nexus",
    lead: "Verbindet KI mit WordPress. Websites entstehen im Gespräch und bestehen danach aus echten Blöcken, die jeder im Editor ändern kann.",
    status: "Vorabversion. Geplant sind eine freie Basisversion und eine Pro-Version. Beide sind noch nicht veröffentlicht.",
    sections: [
      { title: "Bearbeitbar statt eingefroren", text: "Viele KI-Werkzeuge liefern fertiges HTML, das niemand mehr anfassen möchte. Nexus baut mit den Blöcken des WordPress-Editors. Texte, Bilder, Farben und Abstände bleiben mit wenigen Klicks änderbar." },
      { title: "KI mit klaren Rechten", text: "ChatGPT und Claude verbinden sich über die offene Schnittstelle MCP mit der Website. Anmeldung, WordPress-Rollen und Freigaben pro Website legen fest, was sie tun dürfen." },
      { title: "Bausteine für lebendige Seiten", text: "Galerien, Zeitleisten, Anfrageformulare, Konfiguratoren und Animationen, die auf Wunsch auch stillhalten. Zimmer, Angebote oder Touren werden einmal gepflegt und erscheinen überall richtig." },
      { title: "Vom Entwurf zur Seite", text: "Briefing, Gestaltungsrichtungen, Auswahl und Überarbeitung folgen einem festen Ablauf. Eine Seite geht erst nach einer Vorschau online, und jede Änderung lässt sich zurücknehmen." },
      { title: "Mehrere Websites, mehrere Sprachen", text: "Ein Netzwerk verwaltet getrennte Auftritte und Sprachversionen, ohne Inhalte zu vermischen. Muster und Layouts lassen sich gemeinsam nutzen." },
      { title: "Für wen", text: "Für Agenturen und Betriebe, die gestalterische Freiheit wollen und ihre Website trotzdem selbst pflegen möchten." },
    ],
  },
  furesart: {
    category: "Designlabor",
    name: "FuresArt",
    lead: "Unsere Galerie eigenständiger Webdesign-Konzepte. Jede Idee bekommt eine eigene Bildwelt, Schrift und Dramaturgie statt einer Vorlage.",
    status: "Offene Galerie mit Versuchen. Die gezeigten Marken und Läden sind überwiegend erfunden, bestellen oder buchen kann man dort nichts.",
    sections: [
      { title: "Warum ein Labor", text: "Gute Gestaltung entsteht selten im Kundenauftrag unter Zeitdruck. In FuresArt probieren wir ohne Auftrag aus, was eine Website sein kann." },
      { title: "Von der Bäckerei bis zum Autoservice", text: "Eine nostalgische Bäckerei braucht eine andere Sprache als ein Mobilitätsdienst. Deshalb beginnt jedes Konzept bei der Aufgabe und nicht bei einem Raster." },
      { title: "Zum Ausprobieren", text: "Filter, Galerien, Produktansichten und Warenkörbe funktionieren als Muster. Es geht um Führung und Gefühl, nicht um echten Verkauf." },
      { title: "Was daraus wird", text: "Gelungene Muster bauen wir als WordPress-Blöcke für TFV Nexus nach. So landet ein Experiment später in einer echten Website." },
    ],
    visit: { href: "https://furesart.netlify.app/", label: "Galerie öffnen" },
  },
  "tourismus-foerder-verband": {
    category: "Verband",
    name: "Tourismus Förder Verband",
    lead: "Der Verband berät Österreichs Gastgeber und unterstützt sie bei der Digitalisierung.",
    sections: [
      { title: "Die Verbindung zu uns", text: "Fures Tech ist ein Projekt von Tourismus Förder Verband. Im Mittelpunkt stehen Beherbergungs- und Tourismusbetriebe in Österreich." },
      { title: "Beratung und Technik", text: "Der Verband kennt die Fragen der Gastgeber. Wir liefern die passenden digitalen Lösungen." },
    ],
    visit: { href: "https://tourismusverband.net/", label: "Website des Verbands" },
  },
  "serakinci-platform": {
    category: "Produktkatalog",
    name: "Serakıncı Produktkatalog",
    lead: "Ein mehrsprachiger Katalog, der sich selbst mit Produktdaten füllt und international gefunden werden soll.",
    sections: [
      { title: "Daten, die sich selbst einlesen", text: "Ein automatischer Abruf erfasst Namen, Beschreibungen, Kategorien und Bilder. Aus den Daten entstehen fertige Produktseiten." },
      { title: "KI für fehlende Texte", text: "Fehlt eine Beschreibung, schreibt Gemini sie. Texte, die Menschen verfasst haben, bleiben unverändert. Der Katalog erscheint auf Deutsch, Englisch und Türkisch." },
      { title: "Gefunden werden", text: "Die Seiten sind vorab erzeugt, laden schnell und enthalten strukturierte Daten für Suchmaschinen." },
      { title: "Beratung im Katalog", text: "Ein KI-Assistent durchsucht die Produktdaten, schlägt Passendes vor und fasst Eigenschaften zusammen." },
      { title: "Wer was gemacht hat", text: "Furkan Yonat: technische Architektur, KI, Datenabruf und Suchmaschinen. Gülben Eser: Gestaltung, Inhalte, Sprachprüfung und Projektleitung." },
    ],
    visit: { href: "https://www.serakinci.com", label: "Katalog besuchen" },
  },
  zuzumood: {
    category: "Online-Shop",
    name: "ZuzuMood",
    lead: "Der Online-Shop einer Boutique in Texas, in dem man stöbern kann wie im Laden.",
    sections: [
      { title: "Stöbern statt suchen", text: "Kollektionen und Kategorien führen durch das Sortiment." },
      { title: "Ein Blog, der mitverkauft", text: "Redaktionelle Beiträge begleiten den Shop und geben Anlässe zum Wiederkommen." },
      { title: "Bestellung über Etsy", text: "Die Abwicklung läuft über Etsy, damit die Boutique ihr gewohntes System behält." },
    ],
    visit: { href: "https://www.zuzumood.com", label: "Shop besuchen" },
  },
  "hotel-agency-integration": {
    category: "Hotellerie",
    name: "Sechs Hotels, ein Buchungsweg",
    lead: "Bei Near East Hotels und Dorana Tourism haben wir sechs Hotels mit Agenturen und Vertriebskanälen verbunden.",
    sections: [
      { title: "Ausgangslage", text: "Jedes Haus arbeitete für sich. Preise, Verfügbarkeiten und Absprachen mit Agenturen wurden einzeln gepflegt." },
      { title: "Ein gemeinsamer Ablauf", text: "Buchungen zwischen Hotels und Agentur, kombinierte Reiseangebote sowie Preise und Kontingente liefen an einer Stelle zusammen." },
      { title: "Hotelsoftware eingeführt", text: "Einführung von ElektraWeb, Schulung der Mitarbeitenden, Abläufe für Rechnung und Kasse, Anbindung der Online-Vertriebskanäle." },
      { title: "Zuhören, was Gäste sagen", text: "Testbesuche, Gästebefragungen und die Auswertung von Bewertungen zeigten, wo es im Alltag hakte." },
      { title: "Agenturarbeit", text: "Individuelle Reiseangebote, Austausch mit internationalen Partnern, Veranstaltungen und Transfers." },
    ],
  },
  "icalt-2024": {
    category: "Kongress",
    name: "ICALT 2024",
    lead: "Eine internationale Fachkonferenz über digitales Lernen, organisiert gemeinsam mit Dorana Tourism.",
    sections: [
      { title: "Die Konferenz", text: "Die 24. International Conference on Advanced Learning Technologies fand 2024 an der Near East University statt." },
      { title: "Anreise, Unterkunft, Technik", text: "Furkan Yonat plante die Logistik, empfing die internationalen Gäste und kümmerte sich um Transfers, Zimmer und technische Unterstützung." },
      { title: "Programm und Betreuung", text: "Gülben Eser half bei der Planung von Vorträgen und Workshops, koordinierte parallele Sitzungen, übersetzte und betreute die sozialen Medien." },
      { title: "Themen", text: "Digitale Lernplattformen, KI, virtuelle Realität, Lernanalysen und spielerisches Lernen." },
    ],
    visit: { href: "https://2024.icalt.org/", label: "Website der Konferenz" },
  },
};
