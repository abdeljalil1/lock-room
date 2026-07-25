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

  locations: {
    shared: {
      coordinates: "KOORDINATEN",
      hours: "ÖFFNUNGSZEITEN",
      routes: "ANFAHRTSWEGE",
      missionsHere: "MISSIONEN IN DIESEM BÜRO",
      /** "KARTENANSICHT · 51.2254° N, 6.7723° E" */
      mapEmbed: "KARTENANSICHT · {coords}",
      monThu: "MO – DO",
      friday: "FREITAG",
      saturday: "SAMSTAG",
      sunday: "SONNTAG",
      ubahn: "U-Bahn:",
      tram: "Tram:",
      car: "Auto:",
      bike: "Fahrrad:",
      /** "2–6 AGENTEN · 60 MIN · ANGST 2/5" */
      roomMeta: "{players} AGENTEN · {duration} MIN · ANGST {fear}/5",
      roomMetaSoon: "FREIGABE {eta}",
    },
    altstadt: {
      eyebrow: "FELDBÜRO A · GEGR. 2019",
      name: "ALTSTADT HQ",
      blurb:
        "Vier Missionen hinter einer unmarkierten Tür, zwei Minuten vom Rathaus entfernt — versteckt in aller Öffentlichkeit an der längsten Theke der Welt.",
      heroAlt:
        "Der unmarkierte Eingang zum Altstadt-Feldbüro der Cipher Division",
      hoursNote:
        "Die letzte Mission startet 90 Minuten vor Schließung. An Feiertagen gelten Samstagszeiten.",
      bookCta: "Im Altstadt HQ buchen",
      ubahn: "Heinrich-Heine-Allee (U70–U79), 4 Min. zu Fuß.",
      tram: "703/706/712–715 bis Rathaus, 2 Min.",
      car: "Parkhaus Altstadt (Grabbeplatz), 3 Min. — bei Missionsbuchungen übernehmen wir 2 Stunden.",
      bike: "Fahrradständer direkt vor der unmarkierten Tür. Achten Sie auf das Messingschild.",
      loungeEyebrow: "DIE SAFEHOUSE-LOUNGE",
      loungeHeading: "DEBRIEFING BEI EINEM ALTBIER",
      loungeBody:
        "Jede Mission im Altstadt HQ endet im Safehouse — unserer hauseigenen Lounge mit lokalem Altbier vom Fass, Kaffee aus einer Rösterei zwei Straßen weiter und Ihrem Teamfoto als Fahndungsplakat. Bleiben Sie, solange Sie möchten; die nächste Crew kommt durch einen anderen Korridor herein.",
      loungeNote:
        "Nur für spielende Agenten. Gruppenbuchungen können den ganzen Raum reservieren.",
      loungeAlt1: "Die Safehouse-Lounge mit Altbier vom Fass",
      loungeAlt2: "Teamfotos als Fahndungsplakate an der Wand des Safehouse",
    },
    hafen: {
      eyebrow: "FELDBÜRO B · GEGR. 2023",
      name: "MEDIENHAFEN BÜRO",
      blurb:
        "Drei großformatige Missionen in einem umgebauten Lagerhaus zwischen den Gehry-Bauten und dem Rhein — gebaut für größere Teams und längere Operationen.",
      heroAlt:
        "Das umgebaute Lagerhaus mit dem Medienhafen-Büro, direkt am Hafen",
      hoursNote:
        "Signal Lost dauert 90 Minuten — der letzte Start ist 2 Stunden vor Schließung. An Feiertagen gelten Samstagszeiten.",
      bookCta: "Im Medienhafen buchen",
      ubahn: "Völklinger Straße (U71–U83) + 10 Min. Fußweg.",
      tram: "706/708/709 bis Stadttor, 6 Min. zu Fuß am Yachthafen entlang.",
      car: "Eigener Parkplatz hinter dem Lagerhaus — kostenlos für spielende Agenten, Torcode in Ihrer Bestätigungs-E-Mail.",
      bike: "Überdachte Fahrradständer am Eingang der Laderampe.",
      loungeEyebrow: "DIE HAFENKANTINE",
      loungeHeading: "DEBRIEFING AM WASSER",
      loungeBody:
        "Die Kantine des Büros öffnet sich zum Yachthafen: Espresso und kalte Getränke vor Ihrem Briefing, Tische mit Hafenblick für das Debriefing danach. Firmen-Operationen bekommen das Zwischengeschoss — Leaderboard-Bildschirm, Catering aus den Markthallen im Hafen und Platz für 60 Personen.",
      loungeNote:
        "Offen für spielende Agenten und ihre Führungsoffiziere. Für Abendveranstaltungen ist die Anmietung des gesamten Standorts möglich.",
      loungeAlt1: "Die Hafenkantine mit Tischen mit Blick auf den Yachthafen",
      loungeAlt2: "Das Zwischengeschoss, hergerichtet für ein Firmen-Debriefing",
    },
  },

  contact: {
    eyebrow: "SICHERER KANAL",
    heading: "KONTAKT AUFNEHMEN",
    intro:
      "Buchungsänderungen, Gruppenpläne, Fundsachen, Presse — ein Formular erreicht beide Feldbüros. Wir antworten innerhalb eines Werktags.",
    formEyebrow: "VERSCHLÜSSELTES ÜBERTRAGUNGSFORMULAR",
    name: "Name",
    namePlaceholder: "Ihr Name",
    email: "E-Mail",
    emailPlaceholder: "you@email.com",
    phone: "Telefon",
    phoneOptional: "(optional)",
    phonePlaceholder: "+49 …",
    office: "Feldbüro",
    officeAny: "Egal / unklar",
    officeAltstadt: "Altstadt HQ",
    officeHafen: "Medienhafen Büro",
    message: "Nachricht",
    messagePlaceholder: "Womit können wir helfen?",
    consent:
      "Ich bin damit einverstanden, dass Cipher Division diese Nachricht speichert, um meine Anfrage gemäß der Datenschutzerklärung zu beantworten.",
    consentLinkText: "Datenschutzerklärung",
    error:
      "Geben Sie Namen, eine gültige E-Mail, eine Nachricht und die Einwilligung an — dann erneut senden.",
    submit: "Nachricht senden",
    sentHeading: "ÜBERTRAGUNG ERHALTEN",
    sentBody:
      "Ein Führungsoffizier antwortet innerhalb eines Werktags. Dringende Anliegen am Missionstag: Rufen Sie Ihr Feldbüro direkt an — die Nummern stehen rechts.",
    officeDetails: "Bürodetails →",
    mapBoth: "KARTENANSICHT · BEIDE FELDBÜROS",
    beforeYouWrite: "BEVOR SIE SCHREIBEN",
    beforeYouWriteBody:
      "Die meisten Fragen — Umbuchung, Altersgrenzen, Angststufen, Barrierefreiheit — beantwortet das Briefing-FAQ. Gutscheinguthaben prüfen Sie am schnellsten telefonisch.",
    faqLinkText: "Briefing-FAQ",
  },

  events: {
    eyebrow: "GRUPPEN-OPERATIONEN",
    heading: "SETZEN SIE IHRE GANZE EINHEIT EIN",
    intro:
      "Bis zu vier Missionen laufen parallel in unseren zwei Feldbüros — 28 Agenten mit derselben Startzeit, die Lounge ist für Ihr Debriefing reserviert. Größere Einheiten spielen in Wellen.",
    requestQuote: "Angebot anfordern",
    blocks: {
      corporate: {
        title: "FIRMEN-TEAMEVENTS",
        body: "Das Offsite, über das man hinterher wirklich spricht. Parallele Missionen mit Live-Leaderboard, ein moderiertes Debriefing darüber, wie Ihr Team unter Druck tatsächlich kommuniziert, und die Lounge reserviert für Drinks danach. Rechnungsstellung, Catering-Partner und NDA-freundliche Buchung inklusive.",
        price: "AB 32 € / AGENT · 8–120 PERSONEN · TAGESTARIFE UNTER DER WOCHE VERFÜGBAR",
        imageAlt: "Ein Team feiert in der Lounge die geglückte Flucht",
      },
      celebration: {
        title: "JUNGGESELLEN-OPERATIONEN",
        body: "Stellen Sie den Ehrengast ins Zentrum der Verschwörung: ein personalisierter Missionsauftakt mit seinem Namen im Briefing, ein gerahmtes Fahndungsfoto zum Mitnehmen und auf Wunsch ein Prosecco-Debriefing in der Lounge. Kleine Warnung — die Horror-Räume haben schon Verlobungen beendet. (Einmal. Angeblich.)",
        price: "AB 30 € / AGENT · EHRENGAST SPIELT AB 10 AGENTEN KOSTENLOS",
        imageAlt: "Eine Feiergruppe in Missionsausrüstung vor ihrem Briefing",
      },
      student: {
        title: "STUDENTEN-DIVISIONEN",
        body: "Pauschaltarif von Sonntag bis Donnerstag mit gültigem Studierendenausweis — keine Gutscheinjagd, kein Kleingedrucktes. Perfekt für Sabotage in der Lerngruppe, Wohnheim-Rivalitäten und Vereine, die den Spieleabend viel zu ernst nehmen.",
        price: "PAUSCHAL 25 € / AGENT · SO–DO · AUSWEISKONTROLLE AN DER TÜR",
        imageAlt: "Eine Studentengruppe versammelt sich um ein Rätsel",
      },
      seasonal: {
        title: "SAISONALE OPERATIONEN",
        body: "Firmen-Weihnachtsfeiern, Halloween-Übernahmen mit verlängerten Horror-Fassungen und unsere Silvester-Läufe „Final Countdown“, bei denen jede Mission um Mitternacht endet. Saisonale Operationen sind 6–8 Wochen im Voraus ausgebucht — seien Sie früh dran.",
        price: "INDIVIDUELLE ANGEBOTE · BEIDE BÜROS EXKLUSIV BUCHBAR AB 1.900 € / ABEND",
        imageAlt: "Ein saisonaler Partyaufbau im Feldbüro",
      },
    },
    form: {
      dialogLabel: "Angebot anfordern",
      /** "ANGEBOTSANFRAGE · OP-CORP" */
      eyebrow: "ANGEBOTSANFRAGE · {topic}",
      heading: "ERZÄHLEN SIE UNS VON IHRER EINHEIT",
      close: "Schließen",
      date: "Wunschtermin",
      size: "Gruppengröße",
      budget: "Budget (ca.)",
      budgetUnsure: "Noch unklar",
      budgetU500: "Unter 500 €",
      budget500: "500 € – 1.000 €",
      budget1000: "1.000 € – 2.500 €",
      budget2500: "2.500 €+",
      email: "Geschäftliche E-Mail",
      emailPlaceholder: "you@company.com",
      notes: "Sonstiges?",
      notesPlaceholder:
        "Anlass, Catering, unterschiedliche Angsttoleranz, Bedarf an Barrierefreiheit…",
      submit: "Anfrage senden — Antwort innerhalb eines Werktags",
      error:
        "Geben Sie eine gültige geschäftliche E-Mail und eine Gruppengröße zwischen 8 und 120 an.",
      sentHeading: "ANFRAGE ERHALTEN",
      /** "{email}" falls back to a generic phrase when none was given. */
      sentBody:
        "Unser Operations-Team antwortet innerhalb eines Werktags mit einem maßgeschneiderten Plan und Angebot. Prüfen Sie {email} — und Ihren Spam-Ordner, wir klingen verdächtig.",
      sentFallbackEmail: "Ihr Postfach",
    },
  },

  vouchers: {
    eyebrow: "GESCHENKGUTSCHEINE",
    heading: "REKRUTIEREN SIE JEMANDEN, DEN SIE LIEBEN",
    intro:
      "Ein versiegeltes Missionsdossier, in Minuten per E-Mail oder als druckbare Datei. 3 Jahre gültig, einlösbar für jede Mission in beiden Feldbüros.",
    tiersLabel: "Gutscheinstufen",
    tiers: {
      duo: {
        name: "DUO-DOSSIER",
        desc: "Eine Mission für zwei Agenten. Jeder Raum, jedes Büro — der klassische erste Auftrag.",
      },
      squad: {
        name: "TEAM-DOSSIER",
        desc: "Eine Operation für vier Agenten. Genug Hände für die großen Räume, günstiger pro Kopf.",
      },
      open: {
        name: "FREIER BETRAG",
        desc: "Ein Wertgutschein von 50 € bis 200 €. Einlösbar für Missionen, Upgrades oder die Lounge.",
        priceLabel: "Sie entscheiden",
      },
    },
    personalizeLabel: "Gutschein personalisieren",
    personalizeHeading: "DAS DOSSIER PERSONALISIEREN",
    amount: "Betrag",
    recipientName: "Name des Empfängers",
    recipientPlaceholder: "Künftiger Agent",
    yourMessage: "Ihre Nachricht",
    /** "(84 Zeichen übrig)" */
    charactersLeft: "({n} Zeichen übrig)",
    messagePlaceholder: "Ihre erste Mission, sollten Sie sie annehmen…",
    delivery: "Zustellung",
    deliveryLabel: "Zustellart",
    emailTitle: "Sofort per E-Mail",
    emailDesc:
      "Versiegeltes Dossier innerhalb von Minuten im Postfach — oder terminiert auf ein Datum Ihrer Wahl.",
    pdfTitle: "Druckbares PDF",
    pdfDesc: "A5-Fallakten-Design, faltbereit für einen Umschlag. Sie drucken, Sie überreichen.",
    /** "Diesen Gutschein kaufen — 84 €" */
    buy: "Diesen Gutschein kaufen — {price}",
    previewLabel: "Gutschein-Vorschau",
    /** "LIVE-VORSCHAU · ZUSTELLUNG PER E-MAIL" */
    previewEyebrow: "LIVE-VORSCHAU · {delivery}",
    deliveryEmail: "ZUSTELLUNG PER E-MAIL",
    deliveryPdf: "DRUCKBARES PDF",
    topSecret: "STRENG GEHEIM",
    /** "MISSIONSGUTSCHEIN · DUO-DOSSIER" */
    previewTier: "MISSIONSGUTSCHEIN · {tier}",
    previewNameFallback: "AGENT [NAME]",
    previewMessageFallback:
      "Ihre erste Mission, sollten Sie sie annehmen, wartet hinter einer unmarkierten Tür in Düsseldorf.",
    redemptionEyebrow: "SO FUNKTIONIERT DIE EINLÖSUNG",
    redemption1:
      "Die beschenkte Person wählt in der Buchungskonsole eine beliebige Mission und einen Termin.",
    redemption1LinkText: "der Buchungskonsole",
    redemption2:
      "Der Gutscheincode wird in Schritt 4 eingegeben — der Wert wird sofort vom Gesamtbetrag abgezogen.",
    redemption3:
      "Ein Restguthaben bleibt für das nächste Mal auf dem Code. 3 Jahre ab Kauf gültig.",
  },

  missionPage: {
    breadcrumbLabel: "Brotkrumennavigation",
    breadcrumbHome: "START",
    breadcrumbFiles: "FALLAKTEN",
    galleryLabel: "Missionsgalerie",
    /** "BEWEISMITTEL A-01 TRESOR" */
    evidence: "BEWEISMITTEL {label}",
    showShot: "{label} anzeigen",
    shotVault: "A-01 TRESOR",
    shotCorridor: "A-02 KORRIDOR",
    shotOffice: "A-03 BÜRO",
    shotTeam: "A-04 TEAM",
    /** "4,9 · 612 Debriefings" */
    ratingSummary: "{rating} · {count} Debriefings",
    ratingAria: "{rating} von 5 Sternen",
    /** "Diese Mission buchen — ab 28 €" */
    bookFrom: "Diese Mission buchen — ab {price} €",
    giftVoucher: "Als Gutschein verschenken",
    agents: "AGENTEN",
    duration: "DAUER",
    durationUnit: "MIN",
    minAge: "MINDESTALTER",
    fearLevel: "ANGSTSTUFE",
    difficulty: "SCHWIERIGKEIT",
    /** "3,5 / 5" */
    difficultyValue: "{value} / 5",
    languages: "SPRACHEN",
    accessibilityDefault:
      "Hinweise zur Barrierefreiheit für diese Mission erhalten Sie auf Anfrage — rufen Sie Ihr Feldbüro an und wir gehen sie vorab mit Ihnen durch.",
    briefingLabel: "Missions-Briefing",
    briefingEyebrow: "MISSIONS-BRIEFING",
    stillsEyebrow: "ÜBERWACHUNGSBILDER",
    stillAlt: "Setfoto aus der Mission",
    /** "AKTUELLE DEBRIEFINGS · CD-01" */
    recentDebriefs: "AKTUELLE DEBRIEFINGS · {code}",
    relatedLabel: "Verwandte Missionen",
    relatedEyebrow: "VERWANDTE FALLAKTEN",
    /** "2–5 AGENTEN · 75 MIN · MEDIENHAFEN" */
    relatedMeta: "{players} AGENTEN · {duration} MIN · {office}",
    /** "Ab 28 €/Agent" */
    stickyFrom: "Ab {price} €/Agent",
    stickyCta: "Verfügbarkeit prüfen",
    comingSoonNote:
      "Diese Fallakte ist noch geheim. Die Buchung öffnet, sobald die Mission freigegeben ist.",
    detail: {
      "CD-01": {
        heading: "SECHZIG MINUTEN DUNKELHEIT",
        synopsis:
          "Heute Nacht um 23:47 Uhr schaltet der Privattresor der Rheinbank für exakt sechzig Minuten auf den Notstromgenerator um. Das Objekt unseres Klienten — ein Kontobuch, das drei Karrieren beenden und einen Krieg auslösen könnte — liegt in Schließfach 7. Sie sind das Team. Der Stromausfall ist Ihr Zeitfenster. Wenn das Licht zurückkommt, waren Sie nie dort.",
        briefing1:
          "Sie betreten das Gebäude durch den Wartungskorridor, während der Generator anspringt. Von da an stehen Sie den Totmannsystemen der Bank gegenüber: ein druckcodierter Boden, ein Drehschloss, das seit vierzig Jahren niemand geknackt hat, und ein Sicherheitsbüro, das eigentlich leer sein sollte. Blackout ist unsere meistgebuchte Mission — Heist-Tempo, null Schreckmomente und ein Finale mit einer zwei Tonnen schweren Tresortür, über das Agenten wochenlang sprechen.",
        briefing2:
          "Gebaut für gemischte Teams: Parallele Rätselstränge sorgen dafür, dass niemand nur danebensteht. Erstteams schaffen es etwa in der Hälfte der Fälle. Veteranen jagen den Büro-Rekord — 41:12, aufgestellt von einer Crew Buchhalter.",
        accessibility:
          "Vollständig stufenlos. Für einen Krabbeldurchgang gibt es eine Alternativroute; Stroboskopeffekte können im Briefing auf Wunsch abgeschaltet werden. Hörgeschädigte Agenten erhalten alle Audio-Hinweise schriftlich.",
        review1:
          "„Die Enthüllung der Tresortür hat uns allen sechs ein echtes Luftschnappen entlockt. Die Rätsel sind fair — schwer, aber nie willkürlich.“",
        review1By: "AGENT T. · JUL 2026",
        review2:
          "„Als Duo gespielt — intensiv, aber machbar. Die Hinweise des Spielleiters kamen perfekt getimt und nie belehrend.“",
        review2By: "AGENT R. · JUN 2026",
      },
    },
  },

  booking: {
    eyebrow: "BUCHUNGSKONSOLE",
    heading: "RESERVIEREN SIE IHRE MISSION",
    /** "FREIGABE 46 %" */
    clearance: "FREIGABE {pct} %",
    progressLabel: "Buchungsfortschritt",
    phase1: "PHASE 01 · ZUTEILUNG",
    phase2: "PHASE 02 · MISSIONSFENSTER",
    phase3: "PHASE 03 · EINHEIT",
    phase4: "PHASE 04 · IDENTITÄT",
    phase5: "PHASE 05 · FINANZIERUNG",
    phase6: "PHASE 06 · IM EINSATZ",

    stepMission: "Mission",
    stepDateTime: "Datum & Zeit",
    stepTeam: "Team & Tarif",
    stepDetails: "Angaben",
    stepPayment: "Zahlung",
    stepConfirmed: "Bestätigt",

    holdLabel: "TERMIN RESERVIERT",
    holdAria: "Verbleibende Zeit Ihrer Terminreservierung",
    back: "← Zurück",
    next1: "Weiter zu Datum & Zeit →",
    next2: "Weiter zur Teamgröße →",
    next3: "Weiter zu den Angaben →",
    next4: "Weiter zur Zahlung →",
    /** "136 € zahlen & bestätigen" */
    next5: "{total} € zahlen & bestätigen",
    hint1: "WÄHLEN SIE EINE MISSION, UM FORTZUFAHREN",
    hint2: "WÄHLEN SIE TAG & UHRZEIT",
    hint4: "FÜLLEN SIE DIE PFLICHTFELDER AUS",

    step1: {
      heading: "1 · BÜRO & MISSION WÄHLEN",
      officeFilterLabel: "Nach Feldbüro filtern",
      categoryFilterLabel: "Nach Missionstyp filtern",
      allOffices: "Alle Büros",
      allTypes: "Alle Typen",
      missionListLabel: "Verfügbare Missionen",
      assigned: "ZUGEWIESEN",
      fear: "ANGST",
      /** "ab 28 €" — der Preis des Raums bei vollem Team. */
      from: "ab {price} €",
      /** "2–6 AGENTEN · 60 MIN" */
      meta: "{players} AGENTEN · {duration} MIN",
      empty: "Keine Mission passt zu diesen Filtern — erweitern Sie Büro oder Typ.",
    },

    step2: {
      heading: "2 · DATUM & ZEIT WÄHLEN",
      change: "Ändern",
      previousMonth: "Vorheriger Monat",
      nextMonth: "Nächster Monat",
      calendarLabel: "Wählen Sie einen Tag",
      mon: "MO",
      tue: "DI",
      wed: "MI",
      thu: "DO",
      fri: "FR",
      sat: "SA",
      sun: "SO",
      legendAvailable: "Verfügbar",
      legendFew: "Wenige Termine frei",
      legendBooked: "Ausgebucht",
      legendPast: "Vergangen · außerhalb des Buchungsfensters",
      dayAvailable: "verfügbar",
      dayFew: "wenige Termine frei",
      dayBooked: "ausgebucht",
      dayPast: "vergangen",
      dayCutoff: "außerhalb des Buchungsfensters",
      slotsLabel: "Verfügbare Termine",
      selectDay: "WÄHLEN SIE OBEN EINEN TAG",
      slotOpen: "FREI",
      slotLast: "LETZTER TERMIN",
      slotBooked: "BELEGT",
      slotAvailableAria: "verfügbar",
      slotFewAria: "letzter Termin",
      slotBookedAria: "belegt",
      maintenance: "KEINE TERMINE AN DIESEM TAG — RAUM IN WARTUNG",
      /** "23. JUL versuchen" */
      tryDay: "{date} versuchen",
      /** "MISSIONSFENSTER GESICHERT · 22. JULI · 14:30" */
      locked: "MISSIONSFENSTER GESICHERT · {day} · {time}",
      loading: "Verfügbarkeit wird geprüft…",
    },

    step3: {
      heading: "3 · TEAMGRÖSSE & TARIF",
      teamSize: "Wie viele Agenten?",
      decrease: "Ein Agent weniger",
      increase: "Ein Agent mehr",
      /** "OPERATION BLACKOUT SETZT 2–6 AGENTEN EIN" */
      capacity: "{room} SETZT {min}–{max} AGENTEN EIN",
      /** "Team-Bonus aktiv — 13 € weniger pro Agent als im Duo." */
      squadBonus: "Team-Bonus aktiv — {saving} € weniger pro Agent als im Duo.",
      soloHint: "Rekrutieren Sie mehr Agenten — Teams von 6–7 zahlen nur 28 € pro Person.",
      rateLabel: "Wählen Sie Ihren Tarif",
      standard: "Standard",
      standardDesc:
        "Kostenlose Umbuchung bis 72 Stunden vor dem Termin. Alles, was die meisten Teams brauchen.",
      flex: "Flex",
      flexDesc:
        "Beliebig oft umbuchen, bis 72 Stunden vorher. Kostet 3 € pro Agent extra.",
      flexSurcharge: "+ 3 € pro Agent",
      compareShow: "Die beiden Tarife vergleichen",
      compareHide: "Vergleich ausblenden",
      compareFeature: "Was Sie bekommen",
      compareStandard: "Standard",
      compareFlex: "Flex",
      compareReschedule: "Umbuchung bis 72 Std. vorher",
      compareRescheduleStd: "Einmal, kostenlos",
      compareRescheduleFlex: "Unbegrenzt",
      compareInside: "Innerhalb von 72 Stunden",
      compareInsideStd: "Gutschein, im Einzelfall",
      compareInsideFlex: "Gutschein, garantiert",
      comparePrice: "Preis pro Agent",
      comparePriceStd: "Matrixpreis",
      comparePriceFlex: "Matrixpreis + 3 €",
    },

    step4: {
      heading: "4 · ANGABEN ZUM LEITENDEN AGENTEN",
      intro:
        "Eine Person ist unsere Kontaktperson für das gesamte Team — meist wer gebucht hat.",
      name: "Vollständiger Name",
      namePlaceholder: "Ada Berger",
      nameError:
        "Geben Sie den Namen des leitenden Agenten ein — er erscheint auf dem Missionsticket.",
      email: "E-Mail",
      emailPlaceholder: "ada@email.com",
      emailError:
        "Diese E-Mail sieht unvollständig aus — hierhin senden wir Ticket und QR-Code.",
      phone: "Telefon",
      phoneHint: "(nur für den Spieltag)",
      phonePlaceholder: "+49 170 000 0000",
      callsign: "Team-Rufname",
      callsignHint: "(wird auf Ihr Ticket gedruckt)",
      callsignPlaceholder: "z. B. VELVET FOX",
      generateCallsign: "Rufnamen generieren",
      voucher: "Gutschein- oder Agentencode",
      voucherPlaceholder: "z. B. AGENT10",
      applyVoucher: "Gutschein einlösen",
      /** "✓ Code AGENT10 eingelöst — 10 % Rabatt, Sie sparen 14 €." */
      voucherOk: "Code {code} eingelöst — {percent} % Rabatt, Sie sparen {saving} €.",
      voucherBad:
        "Dieser Code ist nicht in unserem System. Prüfen Sie die Schreibweise auf Ihrem Gutschein — Codes haben 7 Zeichen, keine Leerzeichen.",
      consent:
        "Ich bin damit einverstanden, dass Cipher Division diese Angaben speichert, um meine Buchung durchzuführen und zu bestätigen, gemäß der Datenschutzerklärung.",
      consentLinkText: "Datenschutzerklärung",
      consentError:
        "Wir benötigen diese Einwilligung, um die Buchung zu verarbeiten — bitte ankreuzen, um fortzufahren.",
      checksLabel: "Pflichtangaben",
      checkName: "NAME",
      checkEmail: "E-MAIL",
      checkPhone: "TELEFON · OPT",
      checkConsent: "EINWILLIGUNG",
    },

    step5: {
      heading: "5 · ZAHLUNG",
      methodLabel: "Zahlungsart",
      card: "Kredit- / Debitkarte",
      cardSub: "Sofortige Bestätigung",
      cardBadge: "VISA · MC",
      paypal: "PayPal",
      paypalSub: "Mit Ihrem Konto zahlen",
      paypalBadge: "PAYPAL",
      giropay: "Giropay",
      giropaySub: "Deutsche Banküberweisung",
      giropayBadge: "GIROPAY",
      cardNumber: "Kartennummer",
      cardNumberPlaceholder: "4242 4242 4242 4242",
      expiry: "Gültig bis",
      expiryPlaceholder: "MM / YY",
      cvc: "CVC",
      cvcPlaceholder: "123",
      demoNote:
        "Demo-Kasse — es wird nichts abgebucht, und Kartendaten werden weder erfasst noch gesendet.",
      trustEncrypted: "256-Bit-verschlüsselte Kasse",
      trustReschedule: "Kostenlose Umbuchung bis 72 Std.",
      trustInstant: "Sofortige E-Mail-Bestätigung",
      /** "Zahlung als Ada Berger" */
      trustPayer: "Zahlung als {name}",
      payerFallback: "leitender Agent",
      /** "Ihr Termin um 14:30 wurde soeben von einem anderen Team gebucht." */
      takenHeading: "Ihr Termin um {time} wurde soeben von einem anderen Team gebucht.",
      takenBody:
        "Es wurde nichts abgebucht. Ihre Angaben und Ihr Team sind gespeichert — wählen Sie eine neue Zeit und Sie landen direkt wieder hier.",
      takenCta: "Neue Zeit wählen",
    },

    step6: {
      /** "MISSION BESTÄTIGT · CD-2607-0522" */
      confirmed: "MISSION BESTÄTIGT · {reference}",
      /** "22. JULI 2026 · 14:30 · 4 AGENTEN · ALTSTADT" */
      summary: "{when} · {players} AGENTEN · {office}",
      /** "RUFNAME · VELVET FOX" */
      callsign: "RUFNAME · {callsign}",
      stamp: "FREIGABE ERTEILT",
      qrLabel: "QR-Code des Tickets",
      addCalendar: "+ Zum Kalender hinzufügen",
      share: "Mit Ihrem Team teilen",
      resend: "Ticket-E-Mail erneut senden",
      agentNumberLabel: "IHRE AGENTENNUMMER",
      agentNumberNote: "Heute in die Division aufgenommen",
      recordLabel: "RAUMREKORD",
      recordNote: "Schlagen Sie ihn und Ihr Rufname kommt an die Wand",
      escapeRateLabel: "ERFOLGSQUOTE",
      escapeRateNote: "der Erstteams schaffen es hinaus",
      checklistHeading: "CHECKLISTE VOR DER MISSION",
      /** "Seien Sie 15 Minuten früher in ALTSTADT — Kurze Straße 12." */
      check1: "Seien Sie 15 Minuten früher in {office} — {address}.",
      check2: "Bringen Sie den QR-Code oben und einen Lichtbildausweis pro Buchung mit.",
      check3: "Geschlossene Schuhe. Für Taschen und Jacken stehen Schließfächer bereit.",
      check4:
        "Verspätung? Rufen Sie das Feldbüro an — wir halten den Raum, wo es geht.",
      backHome: "← Zurück zum Hauptquartier",
    },

    summary: {
      heading: "MISSIONSMANIFEST",
      mission: "Mission",
      office: "Feldbüro",
      when: "Datum & Zeit",
      notSelected: "Nicht gewählt",
      team: "Team",
      /** "4 Agenten" */
      agents: "{n} Agenten",
      rate: "Tarif",
      rateStandard: "Standard",
      rateFlex: "Flex",
      /** "4 × 34 €" */
      lineItem: "{players} × {per} €",
      subtotal: "Zwischensumme",
      /** "Gutschein AGENT10 (−10 %)" */
      voucherLine: "Gutschein {code} (−{percent} %)",
      total: "Gesamt",
      vatNote: "Inkl. MwSt. Keine Buchungsgebühren.",
    },

    expiry: {
      eyebrow: "RESERVIERUNG FREIGEGEBEN",
      heading: "IHRE TERMINRESERVIERUNG IST ABGELAUFEN",
      body: "Wir haben Ihren Termin 15 Minuten reserviert und dann für andere Teams freigegeben. Mission, Teamgröße und Angaben sind gespeichert — wählen Sie einfach erneut eine Zeit.",
      cta: "Neue Zeit wählen",
    },
  },
};
