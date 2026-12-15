// German case studies, based on the existing project catalogue and legacy presentations.
// Keep actual product/demo URLs separate from the Fures Tech reference routes.
export type GermanReference = {
  category: string;
  status?: string;
  sections: { title: string; description: string }[];
  visit?: { href: string; label: string };
};

export const GERMAN_REFERENCES: Record<string, GermanReference> = {
  nous: {
    category: "Eigenentwicklung · KI-Infrastruktur",
    status: "In Entwicklung · Mac Agent 0.8.0 Release Candidate. Die neuen lokalen Agentenfunktionen sind im Code implementiert und teilweise in isolierten Testumgebungen geprüft. Installation und Abnahme auf einem realen Mac sowie weitergehende Modellsteuerung stehen noch aus.",
    sections: [
      { title: "Eine Arbeitsumgebung statt einzelner Chatfenster", description: "NOUS bringt unterschiedliche KI-Modelle in einer gemeinsamen, messengerähnlichen Arbeitsumgebung zusammen. Die Modelle können aufeinander eingehen, Vorschläge ergänzen, unterschiedliche Lösungswege diskutieren und gemeinsam an einem Thema arbeiten. Nutzer wählen, welche Teilnehmer antworten, und können Diskussionen jederzeit unterbrechen." },
      { title: "Modellübergreifende Zusammenarbeit", description: "Anbindungen an die Modellfamilien von ChatGPT, Claude, Gemini und GitHub Copilot ermöglichen unterschiedliche Perspektiven in einem gemeinsamen Gespräch. Automatische Gesprächsrunden, gezielte @Erwähnungen und separate Einzelgespräche unterstützen verschiedene Arbeitsweisen. Die verfügbaren Funktionen hängen von der jeweiligen Anbindung ab." },
      { title: "Bestehende KI-Abonnements statt zusätzlicher API-Kosten", description: "NOUS nutzt auf dem Mac vorhandene KI-Anwendungen und deren unterstützte Schnittstellen, statt jede Anfrage über separat abgerechnete KI-APIs zu senden. Claude ist über die Desktop-Anwendung angebunden; ChatGPT kann über Apple-Kurzbefehle und die ChatGPT-Erweiterung sowie über MCP eingebunden werden, Gemini über lokale CLI- und vorgesehene MCP-Anbindungen. Ziel ist, zusätzliche API-Kosten durch die Nutzung bestehender Abonnements möglichst gering zu halten. Funktionsumfang und Nutzungslimits der jeweiligen Anbieter bleiben gültig; einzelne direkte App-Anbindungen, insbesondere Gemini, müssen noch im realen Betrieb abgenommen werden." },
      { title: "Ein gemeinsames, langfristiges Gedächtnis", description: "Gespräche, Projektwissen, Entscheidungen, Erfahrungen, Fehler und Lösungswege werden in einer lokalen SQLite-Datenbank strukturiert abgelegt. Das System bewahrt ursprüngliche Nachrichten und die Entwicklung von Wissenseinträgen, statt sämtliche Informationen durch kurze Zusammenfassungen zu ersetzen." },
      { title: "Intelligente Wissenssuche", description: "Volltextsuche, kontextabhängige Auswahl relevanter Erinnerungen und verknüpfte Wissenseinträge helfen, frühere Entscheidungen und erprobte Lösungen wiederzufinden. Eine optionale semantische Suche kann mit einem lokalen Embedding-Modell ergänzt werden. Widersprüche und veraltete Informationen bleiben nachvollziehbar." },
      { title: "Telegram, MCP & Entwicklungswerkzeuge", description: "Telegram verbindet den Messenger mit der Arbeitsumgebung. Über das Model Context Protocol (MCP) können kompatible KI-Clients auf freigegebene Erinnerungen und Gesprächskontexte zugreifen. Eine kontrollierte GitHub-Anbindung unterstützt die projektbezogene Recherche und Entwicklung. Berechtigungen und Fähigkeiten unterscheiden sich je nach Client." },
      { title: "Neu: NOUS Mac Agent", description: "Der lokale macOS-Agent erweitert NOUS um Systemdiagnosen, begrenzten Dateizugriff, Projektinventarisierung und statische Prüfungen von Python-Code. Ein Aufgabenmotor verwaltet Vorschläge, konkrete Ausführungspläne, separate lokale Freigaben, Status, Abbruch und nachvollziehbare Ergebnisse. Der Agent ist standardmäßig deaktiviert." },
      { title: "Neu: Automatisierung und Ereignisse", description: "Zeitbasierte Regeln können freigegebene Systemdiagnosen anstoßen. Ein Ereignispilot erkennt definierte Schwellen für freien Speicherplatz und erstellt lokale Aktivitätsberichte. Kontrollierte Aufgabenvorschläge und eine optionale Status- bzw. Ergebnismeldung über Telegram ergänzen den Workflow; eine unbeaufsichtigte allgemeine Ausführung ist nicht freigegeben." },
      { title: "Neu: Native macOS-Integration", description: "Der Anwendungspilot unterstützt das Starten ausgewählter Apple-Anwendungen und eines zuvor geprüften Kurzbefehls. Die Desktop-Pilotfunktionen für Beobachtung, Screenshots sowie Tastatur-, Klick- und Accessibility-Aktionen sind auf definierte Testabläufe im Rechner beschränkt. Betriebssystemfreigaben und ausdrückliche Nutzerbestätigung bleiben erforderlich; eine freie Fernsteuerung ist nicht Bestandteil des aktuellen Release Candidate." },
      { title: "Neu: Lokale Installation und Wiederherstellung", description: "Der Release Candidate ergänzt kontrollierte Offline-Installation, Aktualisierung, Rollback und Deinstallation mit Integritätsprüfungen. Ein optionaler, manuell einzurichtender Start beim macOS-Login ist für einen eingeschränkten Basisbetrieb vorgesehen. Die Freigabe auf physischer Hardware ist ein separater Abnahmeschritt." },
      { title: "Datenschutz und Kontrolle als Architekturprinzip", description: "Das zentrale Archiv bleibt lokal; ein optionaler verschlüsselter Datenspeicher und differenzierte Freigaben begrenzen den Zugriff auf Inhalte. Bei externen KI-Modellen werden die für eine Anfrage freigegebenen Informationen an den jeweiligen Anbieter übermittelt. NOUS soll mit vorhandenen Abonnements arbeiten, ohne zusätzliche kostenpflichtige KI-APIs vorauszusetzen oder Nutzungslimits zu umgehen." },
      { title: "Die Vision: Ein persönliches KI-Betriebssystem", description: "NOUS wird als unabhängige Koordinations- und Wissensschicht entwickelt. Langfristig sollen passende lokale und externe Modelle je nach Aufgabe zusammenarbeiten, Wissen über einzelne Sitzungen hinweg bewahren und freigegebene Arbeitsabläufe ausführen. Die Auswahl nach Aufwand und Ressourcen sowie erweiterte Agentenfunktionen sind Teil der weiteren Entwicklung." },
    ],
  },
  "tfv-nexus": {
    category: "Eigenentwicklung · WordPress & KI-Design",
    status: "Release Candidate 0.24.0-rc19 · Die Plattform wird aktiv weiterentwickelt. Eine kommerzielle Veröffentlichung als Free- und Pro-Produkt ist vorgesehen; die öffentliche Freigabe und der endgültige Funktionsumfang sind noch nicht bestätigt.",
    sections: [
      { title: "Eine Plattform statt vieler Einzelwerkzeuge", description: "TFV Nexus vereint Webdesign, Entwicklung, Inhaltsverwaltung und technische WordPress-Operationen in einer gemeinsamen Plattform. TFV Dynamic Studio bildet den Kern: ein natives Gutenberg-Plugin, das Gestaltung und KI-gestützte Arbeitsabläufe miteinander verbindet." },
      { title: "Designfreiheit mit echter Bearbeitbarkeit", description: "Individuelle Websites sollen nicht aus starren HTML-Exporten oder eingebetteten Fremdseiten bestehen. Nexus setzt auf native WordPress-Blöcke, wiederverwendbare Komponenten und den visuellen Block-Editor. Texte, Medien, Farben, Typografie und Layouts bleiben über die vorgesehenen Editor-Steuerelemente zugänglich." },
      { title: "Design Studio und Komponentenbibliothek", description: "Dynamische Hero-Bereiche, Inhaltskarten, Galerien, Zeitachsen, Testimonials, Anfrageformulare und interaktive Konfiguratoren erweitern den Gutenberg-Editor. Globale Design-Presets, Muster, lokal eingebundene Schriften und responsive Einstellungen unterstützen konsistente Markenauftritte." },
      { title: "Animation und dynamische Inhalte", description: "Das Animation Studio ergänzt Blöcke um Scroll-, Hover- und Einblendeffekte unter Berücksichtigung reduzierter Bewegung. Dynamische Kollektionen für Zimmer, Angebote, Touren, Destinationen oder Fahrzeuge verbinden Inhalte und Darstellungen, damit verknüpfte Listen bei Änderungen aktualisiert werden." },
      { title: "Design Compiler: vom Konzept zum Blocksystem", description: "Eine strukturierte Design-Zwischensprache (Design IR) übersetzt unterstützte Gestaltungsentscheidungen in registrierte Gutenberg-Blöcke. Validierung und Entwurfsabläufe helfen, Layouts nachvollziehbar und wiederverwendbar aufzubauen. Visuelle Übereinstimmung wird gesondert geprüft; eine automatisch pixelgenaue Umsetzung wird nicht versprochen." },
      { title: "Native MCP: KI direkt mit WordPress verbinden", description: "Der integrierte Model Context Protocol Server verbindet autorisierte KI-Clients wie ChatGPT und Claude mit WordPress-Funktionen. OAuth, WordPress-Rollen, explizite Website-Berechtigungen und ein kontrollierter Werkzeugkatalog begrenzen den Zugriff auf die jeweiligen Aufgaben und Websites." },
      { title: "Atelier: KI-gestützte kreative Entwicklung", description: "Der Atelier-Workflow verbindet Briefing, kreative Richtungen, Layoutauswahl und iterative Überarbeitung. Entwürfe können geprüft und gezielt repariert werden. Browseranalysen und unabhängige visuelle Bewertungen ergänzen den Entwicklungsprozess; sie ersetzen keine tatsächliche Designabnahme." },
      { title: "Multisite und mehrsprachige Websites", description: "Ein zentraler Network Manager unterstützt getrennte Website-Kontexte, sprachspezifische Websites, Berechtigungsregeln und kontrollierte Synchronisation. Wiederverwendbare Muster und Layouts erleichtern die Verwaltung größerer Website-Netzwerke, ohne die Inhalte aller Websites zu vermischen." },
      { title: "Qualität, Sicherheit und Rückverfolgbarkeit", description: "Vorschauen, Freigaben, Revisionsprüfungen, Aktivitätsprotokolle und kontrollierte Rücksetzpfade schützen sensible Änderungen. Die Bearbeitbarkeit wird anhand tatsächlicher Seiten geprüft; responsive Darstellung, Barrierefreiheit und visuelle Qualität sind eigene Prüfziele." },
      { title: "Für Agenturen, Unternehmen und den Tourismus", description: "Nexus ist für individuelle Unternehmenswebsites, Hotel- und Reiseauftritte sowie komplexere digitale Projekte konzipiert. Das Ziel ist, kreative Freiheit und wiederverwendbare technische Architektur zu kombinieren, ohne Kunden die Kontrolle über ihre Website zu nehmen." },
      { title: "FuresArt als kreatives Forschungslabor", description: "Die FuresArt Design Lab Galerie erprobt individuelle visuelle Konzepte mit eigenen KI-gestützten Designmethoden. Ausgewählte Gestaltungs- und Interaktionsmuster fließen in die Entwicklung wiederverwendbarer nativer Gutenberg-Komponenten ein." },
      { title: "Produktstrategie: Free und Pro", description: "Geplant sind eine frei verfügbare Basisversion und eine erweiterte Pro-Version mit umfassender KI- und Native-MCP-Integration. Die Paketierung, Freigabekriterien und kommerzielle Veröffentlichung werden vorbereitet. Ein Kaufangebot oder eine bereits erfolgte Veröffentlichung wird damit nicht zugesagt." },
    ],
  },
  furesart: {
    category: "Eigenentwicklung · Kreatives Designlabor",
    status: "Experimentelle Designgalerie · Die gezeigten Marken und Geschäftsfunktionen sind überwiegend fiktive Konzepte. Die Übertragung ausgewählter Gestaltungselemente in native Gutenberg-Komponenten von TFV Nexus wird weiterentwickelt.",
    sections: [
      { title: "Ein Labor für individuelle digitale Markenwelten", description: "FuresArt ist unsere Galerie eigenständiger Webdesign-Konzepte. Statt einer wiederkehrenden Standardvorlage erhält jede Idee eine eigene visuelle Sprache, Typografie, Bildwelt und Dramaturgie. Unterschiedliche Branchen dienen als Ausgangspunkt für gestalterische Experimente." },
      { title: "Entwickelt im Umfeld von TFV Nexus", description: "Unsere eigenen KI-gestützten Designmethoden aus dem TFV-Nexus-Ökosystem, darunter der Design Architecture Director, fließen in die Entwicklung ausgewählter FuresArt-Konzepte ein. Die Galerie zeigt kreative Möglichkeiten dieser Methoden anhand eigenständiger Web-Prototypen. Die ursprünglichen Demos verwenden HTML, CSS und JavaScript; sie sind nicht durchgehend bereits als native Gutenberg-Seiten umgesetzt." },
      { title: "Vielfalt statt Einheitsdesign", description: "Von nostalgischen Bäckereien und editorialen Food-Konzepten über mediterrane Tierbedarf-Studios bis zu industriell geprägten Mobilitätsdiensten: unterschiedliche Aufgaben führen zu eigenständigen visuellen Lösungen. Gestaltung, Tonalität und Interaktionen werden auf die jeweilige fiktive Marke abgestimmt." },
      { title: "Interaktionen als Teil des Designs", description: "Die Prototypen erproben responsive Navigation, Filter, Galerien, Produktansichten, Beispiel-Warenkörbe und interaktive Formulare. Dabei geht es um Nutzerführung und Gestaltung, nicht um einen realen Verkauf oder produktive Buchungs- und Zahlungssysteme." },
      { title: "Vom Experiment zur wiederverwendbaren Nexus-Komponente", description: "Im FuresArt Workshop werden ausgewählte Layouts, Animationen und Interaktionsmuster analysiert und als native Gutenberg-Blöcke, Muster und Designsteuerungen für TFV Nexus weiterentwickelt. Ziel ist es, die kreative Freiheit individueller JavaScript-Websites mit visueller Bearbeitbarkeit in WordPress zu verbinden. Die visuelle Übereinstimmung und Editor-Kompatibilität werden je Komponente geprüft." },
      { title: "Eine fortlaufende Designforschung", description: "FuresArt liefert neue gestalterische Impulse für Nexus. Erkenntnisse aus den Prototypen helfen, die Designbibliothek, wiederverwendbare Komponenten und kreative KI-Arbeitsabläufe weiterzuentwickeln. So entsteht aus jedem Experiment potenziell ein Baustein für zukünftige Kundenprojekte." },
    ],
    visit: { href: "https://furesart.netlify.app/?utm_source=chatgpt.com", label: "FuresArt Design Lab ansehen" },
  },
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
