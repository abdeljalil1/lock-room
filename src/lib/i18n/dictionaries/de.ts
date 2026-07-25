import type { Dictionary } from "../dictionaries";

export const de: Dictionary = {
  meta: {
    title: "Cipher Division — Escape Rooms in Düsseldorf",
    description:
      "Premium-Escape-Missionen in Düsseldorf. Zwei Feldbüros, sieben aktive Operationen. Wir rekrutieren täglich neue Agenten.",
  },

  common: {
    brand: "CIPHER DIVISION",
    brandTagline: "FELDBÜRO DÜSSELDORF",
    homeAriaLabel: "Cipher Division Startseite",
    skipToContent: "Zum Inhalt springen",
  },

  nav: {
    mainLabel: "Hauptnavigation",
    menuLabel: "Menü",
    languageLabel: "Sprache",
    locations: "Standorte",
    rooms: "Escape Rooms",
    booking: "Buchung",
    events: "Events & Gruppen",
    contact: "Kontakt",
    cta: "Mission buchen",
    altstadt: "Altstadt — HQ",
    hafen: "Medienhafen — Büro",
    allRooms: "Alle Missionen",
    vouchers: "Gutscheine",
    book: "Jetzt buchen",
    codeFiles: "AKTEN",
  },

  hero: {
    label: "Startbereich",
    status: "REKRUTIERUNG AKTIV · KEINE FREIGABE ERFORDERLICH",
    /** Rendered with `white-space: pre-line`; the line break is intentional. */
    headline: "IHRE MISSION\nBEGINNT HIER",
    headlineAria: "Ihre Mission beginnt hier",
    body: "Sechzig Minuten. Ein verschlossener Raum. Eine Geschichte, die Sie wie den Agenten behandelt, der Sie immer schon sein wollten. Sieben Live-Missionen in zwei Düsseldorfer Feldbüros.",
    bookCta: "Mission buchen",
    trailerCta: "Trailer ansehen",
    officePickerLabel: "WÄHLEN SIE IHR FELDBÜRO",
    officeAltstadt: "Altstadt",
    officeHafen: "Medienhafen",
    imageAlt:
      "Ein schwach beleuchteter Korridor, der zu einer schweren Tresortür in einem Feldbüro der Cipher Division führt",
  },

  trailer: {
    dialogLabel: "Missions-Trailer",
    slate: "FELDAUFNAHMEN · CD/TRAILER/2026",
    close: "Trailer schließen",
    posterAlt: "Standbild aus dem Missions-Trailer der Cipher Division",
  },

  awards: {
    label: "Bewertungen und Auszeichnungen",
    googleStarsAria: "4,9 von 5 Sternen",
    googleReviews: "Google · 2.347 Bewertungen",
    tripadvisor: "Tripadvisor",
    tripadvisorSub: "Travelers' Choice 2025",
    tera: "TERA Award",
    teraSub: "Beste Immersion, Deutschland 2025",
    agents: "40.000+ Agenten",
    agentsSub: "rekrutiert seit 2019",
  },

  agency: {
    label: "Die Agentur",
    eyebrow: "AKTE 00 · DIE AGENTUR",
    heading:
      "EINE AGENTUR, DIE NICHT EXISTIERT, REKRUTIERT MENSCHEN, DIE NIEMALS HIER WAREN",
    body: "Cipher Division operiert von zwei unmarkierten Adressen in Düsseldorf. Hinter jeder Tür: eine vollständig gebaute Welt — Kulissen von Filmszenografen, Rätsel entwickelt von einem früheren Geheimdienstanalysten und ein Spielleiter, der jede Ihrer Bewegungen verfolgt. Sie haben sechzig bis neunzig Minuten. Die Uhr verhandelt nicht.",
    link: "Fallakten durchsuchen ↓",
    statMissions: "MISSIONEN DURCHGEFÜHRT",
    statAgents: "AGENTEN REKRUTIERT",
    statRate: "ERFOLGSQUOTE",
  },

  steps: {
    label: "So funktioniert es",
    eyebrow: "STANDARDVERFAHREN",
    heading: "DREI SCHRITTE BIS ZUM EINSATZ",
    /** "SCHRITT 01" — `{n}` is the zero-padded step number. */
    stepNumber: "SCHRITT {n}",
    less: "− Weniger",
    more: "+ Mehr Infos",
    pricing: "+ Preise erklärt",
    items: {
      assemble: {
        title: "STELLEN SIE IHR TEAM ZUSAMMEN",
        body: "2 bis 7 Agenten pro Mission. Freunde, Familie, Kollegen — alle über dem in der Fallakte genannten Mindestalter.",
        more: "Größere Gruppe? Bis zu vier Missionen laufen parallel in beiden Büros — 28 Agenten gleichzeitig, selbe Startzeit. Für alles Größere siehe Events & Gruppen.",
      },
      pick: {
        title: "DATUM & MISSION WÄHLEN",
        body: "Live-Verfügbarkeit, sofortige Bestätigung. Online zahlen oder mit Karte reservieren — den Gesamtbetrag zahlen Sie erst 72 Stunden vor dem Einsatz.",
        more: "Der Preis richtet sich nach der Teamgröße: ab 28 €/Agent in Teams von 6–7 bis 42 €/Agent als Duo. Die genaue Matrix sehen Sie vor der Zahlung — keine Zusatzgebühren an der Kasse.",
      },
      report: {
        title: "ANTRETEN & SPIELEN",
        body: "Kommen Sie 15 Minuten früher zum Briefing. Dann schließt die Tür, die Uhr läuft und die Geschichte hört auf, Fiktion zu sein.",
        more: "Ein Spielleiter verfolgt Ihre Mission per Kamera und gibt Hinweise nur auf Anfrage. Keine Handys, kein Vorwissen nötig — alles, was Sie brauchen, ist im Raum.",
      },
    },
  },

  missions: {
    label: "Escape Rooms",
    eyebrow: "AKTIVE FALLAKTEN",
    heading: "WÄHLEN SIE IHRE MISSION",
    filterLabel: "Nach Feldbüro filtern",
    filterAll: "Alle Büros",
    filterAltstadt: "Altstadt HQ",
    filterHafen: "Medienhafen",
    /** "AKTE CD-01" — `{code}` is the room's case-file code. */
    caseFile: "AKTE {code}",
    classified: "GEHEIM",
    /** "FREIGABE OKT 2026" — `{eta}` is the release window. */
    declassified: "FREIGABE {eta}",
    agentsLabel: "AGENTEN",
    durationLabel: "DAUER",
    durationUnit: "MIN",
    fearLabel: "ANGSTSTUFE",
    /** Accessible name for the fear dial. `{n}` is 1–5. */
    fearAria: "Angststufe {n} von 5",
    declassifyHint: "Zum Freigeben darüberfahren",
    viewMission: "Mission ansehen",
    bookMission: "Diese Mission buchen",
    tagAdventure: "ABENTEUER",
    tagHorror: "HORROR",
    tagComingSoon: "DEMNÄCHST",
    officeAltstadt: "ALTSTADT",
    officeHafen: "MEDIENHAFEN",
  },

  rooms: {
    "CD-01": {
      name: "OPERATION BLACKOUT",
      hook: "Strom kappen. Tresor öffnen. Verschwinden, bevor das Netz zurückkommt.",
      imageAlt:
        "Ein abgedunkelter Banktresor mitten im Coup, Taschenlampenlicht auf dem Zahlenschloss",
    },
    "CD-02": {
      name: "THE MIDNIGHT COURIER",
      hook: "Ein toter Briefkasten ging schief. Das Paket liegt noch irgendwo in Zimmer 402.",
      imageAlt:
        "Ein Hotelzimmer aus der Zeit des Kalten Krieges mit gepacktem Koffer und Wählscheibentelefon",
    },
    "CD-03": {
      name: "VAULT SIEBEN",
      hook: "Sieben Türen unter dem Rhein. Eine Kombination, die niemand notiert hat.",
      imageAlt: "Ein langer Tresorgang, gesäumt von nummerierten Stahltüren",
    },
    "CD-04": {
      name: "SIGNAL LOST",
      hook: "Eine Abhörstation antwortet nicht mehr. Sie sind diejenigen, die man hineinschickt.",
      imageAlt: "Eine verlassene Funkabhörstation neben einem Antennenfeld",
    },
    "CD-05": {
      name: "ASYLUM PROTOCOL",
      hook: "Patient 23 hat nie existiert. Wer unterschreibt dann immer wieder das Logbuch?",
      imageAlt:
        "Ein verlassener Anstaltsflügel mit rostigen Bettgestellen und abblätternden Wänden",
    },
    "CD-06": {
      name: "THE ARCHIVIST",
      hook: "Er führte eine Akte über jeden in dieser Stadt. Ihre ist bereits offen.",
      imageAlt:
        "Hoch aufragende Archivregale, die sich in der Dunkelheit verlieren",
    },
    "CD-07": {
      name: "DEAD FREQUENCY",
      hook: "Die Übertragung endete 1987. Letzte Nacht begann sie erneut.",
      imageAlt: "Ein altes Sendestudio mit leuchtendem ON-AIR-Schild",
    },
    "CD-08": {
      name: "PROJECT LAZARUS",
      hook: "████████ ██ ███ █████████ ████. ████████ 2026.",
      imageAlt: "Geschwärztes Missionsbildmaterial",
    },
  },

  testimonials: {
    label: "Erfahrungsberichte",
    eyebrow: "DEBRIEFING-PROTOKOLLE",
    items: {
      one: {
        quote:
          "„WIR HABEN DREISSIG RÄUME IN EUROPA GESPIELT. NICHTS KOMMT AN DAS BÜHNENBILD VON ASYLUM PROTOCOL HERAN.“",
        attribution: "AGENT M. · KÖLN · ★★★★★",
      },
      two: {
        quote:
          "„UNSER SECHSERTEAM SPRICHT NOCH IMMER VOM MOMENT AN DER TRESORTÜR. DAS BESTE OFFSITE, DAS WIR JE HATTEN.“",
        attribution: "AGENT K. · FIRMEN-OP · ★★★★★",
      },
      three: {
        quote:
          "„SIGNAL LOST MIT 40 SEKUNDEN RESTZEIT GESCHAFFT. MEINE HÄNDE ZITTERTEN. DIE NÄCHSTE IST GEBUCHT.“",
        attribution: "AGENT S. · DÜSSELDORF · ★★★★★",
      },
    },
  },

  faq: {
    label: "Häufig gestellte Fragen",
    eyebrow: "GEHEIMDIENST-BRIEFING",
    heading: "FRAGEN, BEANTWORTET",
    groups: {
      booking: {
        label: "BUCHUNG",
        items: {
          howFarAhead: {
            q: "Wie früh sollte ich buchen?",
            a: "Termine unter der Woche sind meist 1–2 Tage vorher frei. Freitag- und Samstagabende sind etwa eine Woche im Voraus ausgebucht. Buchen Sie jederzeit online — der Kalender zeigt die Live-Verfügbarkeit.",
          },
          reschedule: {
            q: "Kann ich umbuchen oder stornieren?",
            a: "Standardbuchungen können bis 72 Stunden vor dem Termin kostenlos umgebucht werden. Flex-Tarif-Buchungen (+3 €/Agent) lassen sich bis 72 Stunden vorher beliebig oft verschieben. Innerhalb von 72 Stunden kontaktieren Sie uns — unvermeidbare Stornierungen wandeln wir in einen Gutschein um.",
          },
          payOnline: {
            q: "Muss ich online bezahlen?",
            a: "Sie können den Gesamtbetrag online zahlen oder mit Karte reservieren und im Feldbüro bezahlen. Gruppen ab 6 Personen zahlen online, um den Termin zu sichern.",
          },
        },
      },
      safety: {
        label: "SICHERHEIT",
        items: {
          locked: {
            q: "Sind die Räume wirklich verschlossen?",
            a: "Nein. Jeder Raum hat einen Notausgang, der sich jederzeit von innen öffnen lässt, und ein Spielleiter beobachtet Ihre Mission von der ersten bis zur letzten Sekunde.",
          },
          scary: {
            q: "Wie gruselig sind die Horror-Missionen?",
            a: "Achten Sie auf die Angstanzeige jeder Fallakte. Missionen der Stufe 4–5 setzen Live-Schauspieler, Dunkelheit und plötzliche Geräusche ein. Niemand berührt Sie ohne die im Briefing gewählte Einwilligung, und Sie können jede Mission mit einem einzigen Wort pausieren.",
          },
          minimumAge: {
            q: "Gibt es ein Mindestalter?",
            a: "Abenteuer-Missionen: ab 10 Jahren (unter 16 nur mit einer erwachsenen Person im Raum). Horror-Missionen: ab 16 Jahren, ohne Ausnahme — Ausweiskontrolle möglich.",
          },
        },
      },
      pricing: {
        label: "PREISE",
        items: {
          cost: {
            q: "Was kostet eine Mission?",
            a: "Ab 28 € pro Agent in Teams von 6–7, bis 42 € pro Agent als Duo. Die vollständige Matrix erscheint in Schritt 3 der Buchung, vor jeder Zahlung.",
          },
          discounts: {
            q: "Gibt es Studenten- oder Gruppenrabatte?",
            a: "Studierende spielen Sonntag–Donnerstag pauschal für 25 €/Agent mit gültigem Ausweis. Firmen und Gruppen ab 12 Personen erhalten individuelle Preise — siehe Events & Gruppen.",
          },
        },
      },
      accessibility: {
        label: "BARRIEREFREIHEIT",
        items: {
          wheelchair: {
            q: "Sind die Missionen barrierefrei?",
            a: "Operation Blackout, The Midnight Courier und Vault Sieben sind vollständig stufenlos. Jede Fallakte enthält detaillierte Hinweise zur Barrierefreiheit; rufen Sie uns an und wir gehen jede Mission vorab mit Ihnen durch.",
          },
          languages: {
            q: "In welchen Sprachen können wir spielen?",
            a: "Jede Mission läuft auf Englisch, Deutsch und Französisch. Wählen Sie Ihre Briefing-Sprache bei der Buchung — Texte im Raum sind zweisprachig EN/DE mit französischer Audio-Unterstützung.",
          },
        },
      },
    },
  },

  bookCta: {
    label: "Jetzt buchen",
    heading: "DIE UHR LÄUFT BEREITS",
    body: "Missionen ab 28 € pro Agent. Wochenendtermine sind schnell weg — Freitag- und Samstagabende etwa eine Woche im Voraus ausgebucht.",
    cta: "Mission buchen",
  },

  cookies: {
    label: "Cookie-Einwilligung",
    body: "Wir verwenden Cookies ausschließlich für Buchungsanalysen — kein Werbe-Tracking.",
    details: "Details",
    decline: "Ablehnen",
    accept: "Akzeptieren",
  },

  footer: {
    blurb:
      "Premium-Escape-Missionen in Düsseldorf. Zwei Feldbüros, sieben aktive Operationen. Wir rekrutieren täglich neue Agenten.",
    viewOnMap: "Auf der Karte ansehen →",
    offices: {
      altstadt: {
        tag: "FELDBÜRO A",
        name: "Altstadt HQ",
        hours1: "MO–DO 14:00–22:00",
        hours2: "FR–SO 10:00–23:30",
      },
      hafen: {
        tag: "FELDBÜRO B",
        name: "Medienhafen Büro",
        hours1: "MO–DO 15:00–22:00",
        hours2: "FR–SO 10:00–23:30",
      },
    },
    newsletter: {
      eyebrow: "GEHEIMDIENST-BRIEFINGS",
      body: "Neue Missionen, saisonale Operationen und Angebote nur für Agenten. Eine E-Mail pro Monat, kein Spam.",
      emailLabel: "E-Mail-Adresse",
      emailPlaceholder: "agent@email.com",
      submit: "Anmelden",
      success: "Freigegeben. Ihr erstes Briefing kommt noch diese Woche.",
    },
    copyright: "© 2026 CIPHER DIVISION GMBH · DÜSSELDORF",
    imprint: "Impressum",
    privacy: "Datenschutz",
    terms: "AGB",
    adminAccess: "ZUGANG FELDBÜRO",
  },
};
