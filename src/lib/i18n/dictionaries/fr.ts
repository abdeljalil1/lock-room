import type { Dictionary } from "../dictionaries";

export const fr: Dictionary = {
  meta: {
    title: "Cipher Division — Escape Games à Düsseldorf",
    description:
      "Missions d'évasion premium à Düsseldorf. Deux bureaux de terrain, sept opérations actives. Recrutement quotidien.",
  },

  common: {
    brand: "CIPHER DIVISION",
    brandTagline: "BUREAU DE TERRAIN DÜSSELDORF",
    homeAriaLabel: "Accueil Cipher Division",
    skipToContent: "Aller au contenu",
  },

  nav: {
    mainLabel: "Navigation principale",
    menuLabel: "Menu",
    languageLabel: "Langue",
    locations: "Lieux",
    rooms: "Missions",
    booking: "Réservation",
    events: "Événements & Groupes",
    contact: "Contact",
    cta: "Réserver une mission",
    altstadt: "Altstadt — QG",
    hafen: "Medienhafen — Bureau",
    allRooms: "Toutes les missions",
    vouchers: "Chèques-cadeaux",
    book: "Réserver",
    codeFiles: "DOSSIERS",
  },

  hero: {
    label: "Section d'accueil",
    status: "RECRUTEMENT ACTIF · AUCUNE HABILITATION REQUISE",
    /** Rendered with `white-space: pre-line`; the line break is intentional. */
    headline: "VOTRE MISSION\nCOMMENCE ICI",
    headlineAria: "Votre mission commence ici",
    body: "Soixante minutes. Une pièce verrouillée. Une histoire qui vous traite comme l'agent que vous soupçonniez être. Sept missions en direct dans deux bureaux de terrain à Düsseldorf.",
    bookCta: "Réserver une mission",
    trailerCta: "Voir la bande-annonce",
    officePickerLabel: "CHOISISSEZ VOTRE BUREAU DE TERRAIN",
    officeAltstadt: "Altstadt",
    officeHafen: "Medienhafen",
    imageAlt:
      "Un couloir faiblement éclairé menant à une lourde porte de chambre forte dans un bureau de terrain Cipher Division",
  },

  trailer: {
    dialogLabel: "Bande-annonce de mission",
    slate: "IMAGES DE TERRAIN · CD/TRAILER/2026",
    close: "Fermer la bande-annonce",
    posterAlt:
      "Image extraite de la bande-annonce de mission Cipher Division",
  },

  awards: {
    label: "Notes et distinctions",
    googleStarsAria: "4,9 étoiles sur 5",
    googleReviews: "Google · 2 347 avis",
    tripadvisor: "Tripadvisor",
    tripadvisorSub: "Travelers' Choice 2025",
    tera: "TERA Award",
    teraSub: "Meilleure immersion, Allemagne 2025",
    agents: "Plus de 40 000 agents",
    agentsSub: "recrutés depuis 2019",
  },

  agency: {
    label: "L'Agence",
    eyebrow: "DOSSIER 00 · L'AGENCE",
    heading:
      "UNE AGENCE QUI N'EXISTE PAS, RECRUTANT DES GENS QUI N'ONT JAMAIS ÉTÉ LÀ",
    body: "Cipher Division opère depuis deux adresses anonymes à Düsseldorf. Derrière chaque porte : un monde entièrement construit — décors conçus par des scénographes de cinéma, énigmes élaborées par un ancien analyste du renseignement, et un maître du jeu qui suit chacun de vos gestes. Vous avez de soixante à quatre-vingt-dix minutes. L'horloge ne négocie pas.",
    link: "Parcourir les dossiers ↓",
    statMissions: "MISSIONS MENÉES",
    statAgents: "AGENTS RECRUTÉS",
    statRate: "TAUX D'ÉVASION",
  },

  steps: {
    label: "Comment ça marche",
    eyebrow: "PROCÉDURE OPÉRATIONNELLE STANDARD",
    heading: "TROIS ÉTAPES AVANT LE DÉPLOIEMENT",
    /** "ÉTAPE 01" — `{n}` is the zero-padded step number. */
    stepNumber: "ÉTAPE {n}",
    less: "− Moins",
    more: "+ Plus d'infos",
    pricing: "+ Tarifs expliqués",
    items: {
      assemble: {
        title: "CONSTITUEZ VOTRE ÉQUIPE",
        body: "De 2 à 7 agents par mission. Amis, famille, collègues — toute personne au-dessus de l'âge minimum indiqué sur le dossier.",
        more: "Groupe plus important ? Jusqu'à quatre missions peuvent se dérouler en parallèle dans les deux bureaux — 28 agents à la fois, même heure de départ. Pour tout ce qui dépasse, voir Événements & Groupes.",
      },
      pick: {
        title: "CHOISIR DATE & MISSION",
        body: "Disponibilités en direct, confirmation immédiate. Payez en ligne ou réservez par carte — vous ne réglez le montant total que 72 heures avant le déploiement.",
        more: "Le tarif dépend de la taille de l'équipe : à partir de 28 €/agent en équipe de 6–7, jusqu'à 42 €/agent en duo. La grille exacte s'affiche avant le paiement — aucuns frais ajoutés à la caisse.",
      },
      report: {
        title: "SE PRÉSENTER & JOUER",
        body: "Présentez-vous 15 minutes en avance pour votre briefing. Puis la porte se verrouille, le chrono démarre, et l'histoire cesse d'être une fiction.",
        more: "Un maître du jeu suit votre mission par caméra et ne vous transmet des informations que si vous le demandez. Pas de téléphone, aucune connaissance préalable requise — tout ce dont vous avez besoin est dans la pièce.",
      },
    },
  },

  missions: {
    label: "Escape games",
    eyebrow: "DOSSIERS ACTIFS",
    heading: "CHOISISSEZ VOTRE MISSION",
    filterLabel: "Filtrer par bureau de terrain",
    filterAll: "Tous les bureaux",
    filterAltstadt: "Altstadt HQ",
    filterHafen: "Medienhafen",
    /** "DOSSIER CD-01" — `{code}` is the room's case-file code. */
    caseFile: "DOSSIER {code}",
    classified: "CLASSÉ",
    /** "DÉCLASSIFIÉ OCT 2026" — `{eta}` is the release window. */
    declassified: "DÉCLASSIFIÉ {eta}",
    agentsLabel: "AGENTS",
    durationLabel: "DURÉE",
    durationUnit: "MIN",
    fearLabel: "NIVEAU DE PEUR",
    /** Accessible name for the fear dial. `{n}` is 1–5. */
    fearAria: "Niveau de peur {n} sur 5",
    declassifyHint: "Survolez pour déclassifier",
    viewMission: "Voir la mission",
    bookMission: "Réserver cette mission",
    tagAdventure: "AVENTURE",
    tagHorror: "HORREUR",
    tagComingSoon: "BIENTÔT",
    officeAltstadt: "ALTSTADT",
    officeHafen: "MEDIENHAFEN",
  },

  rooms: {
    "CD-01": {
      name: "OPERATION BLACKOUT",
      hook: "Coupez le courant. Percez le coffre. Disparaissez avant le retour du réseau.",
      imageAlt:
        "Une chambre forte plongée dans le noir en plein casse, le faisceau d'une lampe sur le cadran",
    },
    "CD-02": {
      name: "THE MIDNIGHT COURIER",
      hook: "Une boîte aux lettres morte a mal tourné. Le colis est encore quelque part dans la chambre 402.",
      imageAlt:
        "Une chambre d'hôtel de l'époque de la guerre froide avec une valise bouclée et un téléphone à cadran",
    },
    "CD-03": {
      name: "VAULT SIEBEN",
      hook: "Sept portes sous le Rhin. Une combinaison que personne n'a notée.",
      imageAlt:
        "Un long couloir de chambre forte bordé de portes en acier numérotées",
    },
    "CD-04": {
      name: "SIGNAL LOST",
      hook: "Une station d'écoute ne répond plus. C'est vous qu'on envoie.",
      imageAlt:
        "Une station d'écoute radio abandonnée au bord d'un champ d'antennes",
    },
    "CD-05": {
      name: "ASYLUM PROTOCOL",
      hook: "Le patient 23 n'a jamais existé. Alors qui continue de signer le registre ?",
      imageAlt:
        "Une aile d'asile abandonnée avec des sommiers rouillés et des murs écaillés",
    },
    "CD-06": {
      name: "THE ARCHIVIST",
      hook: "Il tenait un dossier sur chaque habitant de cette ville. Le vôtre est déjà ouvert.",
      imageAlt:
        "De hauts rayonnages d'archives qui s'enfoncent dans l'obscurité",
    },
    "CD-07": {
      name: "DEAD FREQUENCY",
      hook: "L'émission s'est arrêtée en 1987. La nuit dernière, elle a reprise.",
      imageAlt: "Un ancien studio de diffusion avec un voyant ON AIR allumé",
    },
    "CD-08": {
      name: "PROJECT LAZARUS",
      hook: "████████ ██ ███ █████████ ████. ████████ 2026.",
      imageAlt: "Visuel de mission caviardé",
    },
  },

  testimonials: {
    label: "Témoignages",
    eyebrow: "TRANSCRIPTIONS DE DÉBRIEFING",
    items: {
      one: {
        quote:
          "« NOUS AVONS FAIT TRENTE SALLES À TRAVERS L'EUROPE. RIEN N'ÉGALE LES DÉCORS D'ASYLUM PROTOCOL. »",
        attribution: "AGENT M. · COLOGNE · ★★★★★",
      },
      two: {
        quote:
          "« NOTRE ÉQUIPE DE SIX PARLE ENCORE DU MOMENT DE LA PORTE DU COFFRE. LE MEILLEUR SÉMINAIRE QUE NOUS AYONS ORGANISÉ. »",
        attribution: "AGENT K. · OP ENTREPRISE · ★★★★★",
      },
      three: {
        quote:
          "« SORTIS DE SIGNAL LOST À 40 SECONDES DE LA FIN. J'AVAIS LES MAINS QUI TREMBLAIENT. JE RÉSERVE LA SUIVANTE. »",
        attribution: "AGENT S. · DÜSSELDORF · ★★★★★",
      },
    },
  },

  faq: {
    label: "Questions fréquentes",
    eyebrow: "BRIEFING DE RENSEIGNEMENT",
    heading: "VOS QUESTIONS, NOS RÉPONSES",
    groups: {
      booking: {
        label: "RÉSERVATION",
        items: {
          howFarAhead: {
            q: "Combien de temps à l'avance réserver ?",
            a: "Les créneaux en semaine sont généralement libres 1–2 jours à l'avance. Les vendredis et samedis soir sont complets environ une semaine avant. Réservez en ligne à tout moment — le calendrier affiche les disponibilités en direct.",
          },
          reschedule: {
            q: "Puis-je reporter ou annuler ?",
            a: "Les réservations standard peuvent être reportées gratuitement jusqu'à 72 heures avant votre créneau. Les réservations au tarif Flex (+3 €/agent) peuvent être déplacées autant de fois que vous le souhaitez jusqu'à 72 h avant. À moins de 72 heures, contactez-nous — nous convertissons les annulations inévitables en bon cadeau.",
          },
          payOnline: {
            q: "Dois-je payer en ligne ?",
            a: "Vous pouvez régler la totalité en ligne, ou réserver par carte et payer au bureau de terrain. Les groupes de 6 agents et plus paient en ligne pour bloquer le créneau.",
          },
        },
      },
      safety: {
        label: "SÉCURITÉ",
        items: {
          locked: {
            q: "Les salles sont-elles réellement verrouillées ?",
            a: "Non. Chaque salle dispose d'une sortie de secours qui s'ouvre de l'intérieur à tout moment, et un maître du jeu suit votre mission de la première à la dernière seconde.",
          },
          scary: {
            q: "Les missions d'horreur font-elles très peur ?",
            a: "Consultez l'indicateur de peur de chaque dossier. Les missions de niveau 4–5 font intervenir des acteurs en direct, l'obscurité et des sons soudains. Personne ne vous touche sans l'option de consentement que vous choisissez au briefing, et vous pouvez interrompre toute mission d'un seul mot.",
          },
          minimumAge: {
            q: "Y a-t-il un âge minimum ?",
            a: "Missions aventure : 10 ans et plus (moins de 16 ans accompagnés d'un adulte dans la salle). Missions horreur : 16 ans et plus, sans exception — une pièce d'identité peut être demandée.",
          },
        },
      },
      pricing: {
        label: "TARIFS",
        items: {
          cost: {
            q: "Combien coûte une mission ?",
            a: "À partir de 28 € par agent en équipe de 6–7, jusqu'à 42 € par agent en duo. La grille complète s'affiche à l'étape 3 de la réservation, avant tout paiement.",
          },
          discounts: {
            q: "Proposez-vous des tarifs étudiants ou groupes ?",
            a: "Les étudiants jouent du dimanche au jeudi à 25 €/agent avec une carte valide. Les entreprises et les groupes de 12 agents et plus bénéficient de tarifs sur mesure — voir Événements & Groupes.",
          },
        },
      },
      accessibility: {
        label: "ACCESSIBILITÉ",
        items: {
          wheelchair: {
            q: "Les missions sont-elles accessibles en fauteuil roulant ?",
            a: "Operation Blackout, The Midnight Courier et Vault Sieben sont entièrement de plain-pied. Chaque dossier détaille les notes d'accessibilité ; appelez-nous et nous parcourrons n'importe quelle mission avec vous à l'avance.",
          },
          languages: {
            q: "Dans quelles langues peut-on jouer ?",
            a: "Chaque mission se joue en anglais, en allemand et en français. Choisissez la langue de votre briefing lors de la réservation — les textes dans la salle sont bilingues EN/DE avec un support audio en FR.",
          },
        },
      },
    },
  },

  bookCta: {
    label: "Réserver",
    heading: "L'HORLOGE TOURNE DÉJÀ",
    body: "Missions à partir de 28 € par agent. Les créneaux du week-end partent vite — les vendredis et samedis soir sont complets environ une semaine à l'avance.",
    cta: "Réserver une mission",
  },

  cookies: {
    label: "Consentement aux cookies",
    body: "Nous utilisons des cookies uniquement pour l'analyse des réservations — aucun suivi publicitaire.",
    details: "Détails",
    decline: "Refuser",
    accept: "Accepter",
  },

  footer: {
    blurb:
      "Missions d'évasion premium à Düsseldorf. Deux bureaux de terrain, sept opérations actives. Recrutement quotidien.",
    viewOnMap: "Voir sur la carte →",
    offices: {
      altstadt: {
        tag: "BUREAU DE TERRAIN A",
        name: "Altstadt HQ",
        hours1: "LUN–JEU 14:00–22:00",
        hours2: "VEN–DIM 10:00–23:30",
      },
      hafen: {
        tag: "BUREAU DE TERRAIN B",
        name: "Bureau Medienhafen",
        hours1: "LUN–JEU 15:00–22:00",
        hours2: "VEN–DIM 10:00–23:30",
      },
    },
    newsletter: {
      eyebrow: "BRIEFINGS DE RENSEIGNEMENT",
      body: "Nouvelles missions, opérations saisonnières et offres réservées aux agents. Un e-mail par mois, sans bruit.",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "agent@email.com",
      submit: "S'engager",
      success: "Autorisé. Votre premier briefing arrive dans la semaine.",
    },
    copyright: "© 2026 CIPHER DIVISION GMBH · DÜSSELDORF",
    imprint: "Mentions légales",
    privacy: "Confidentialité",
    terms: "Conditions",
    adminAccess: "ACCÈS BUREAU DE TERRAIN",
  },

  locations: {
    shared: {
      coordinates: "COORDONNÉES",
      hours: "HORAIRES D'OUVERTURE",
      routes: "ITINÉRAIRES D'INFILTRATION",
      missionsHere: "MISSIONS DANS CE BUREAU",
      /** "CARTE INTÉGRÉE · 51.2254° N, 6.7723° E" */
      mapEmbed: "CARTE INTÉGRÉE · {coords}",
      monThu: "LUN – JEU",
      friday: "VENDREDI",
      saturday: "SAMEDI",
      sunday: "DIMANCHE",
      ubahn: "U-Bahn :",
      tram: "Tram :",
      car: "Voiture :",
      bike: "Vélo :",
      /** "2–6 AGENTS · 60 MIN · PEUR 2/5" */
      roomMeta: "{players} AGENTS · {duration} MIN · PEUR {fear}/5",
      roomMetaSoon: "DÉCLASSIFIÉ {eta}",
    },
    altstadt: {
      eyebrow: "BUREAU DE TERRAIN A · FONDÉ EN 2019",
      name: "ALTSTADT HQ",
      blurb:
        "Quatre missions derrière une porte anonyme, à deux minutes du Rathaus — cachées au grand jour dans le plus long comptoir du monde.",
      heroAlt:
        "L'entrée anonyme du bureau de terrain Altstadt de Cipher Division",
      hoursNote:
        "La dernière mission démarre 90 minutes avant la fermeture. Les jours fériés suivent les horaires du samedi.",
      bookCta: "Réserver à Altstadt HQ",
      ubahn: "Heinrich-Heine-Allee (U70–U79), 4 min à pied.",
      tram: "703/706/712–715 jusqu'au Rathaus, 2 min.",
      car: "Parkhaus Altstadt (Grabbeplatz), 3 min — nous validons 2 heures pour toute réservation de mission.",
      bike: "Arceaux juste devant la porte anonyme. Repérez la plaque en laiton.",
      loungeEyebrow: "LE SALON SAFEHOUSE",
      loungeHeading: "DÉBRIEFING AUTOUR D'UNE ALTBIER",
      loungeBody:
        "Chaque mission à Altstadt HQ se termine au Safehouse — notre salon maison avec de l'Altbier locale à la pression, du café d'un torréfacteur situé deux rues plus loin et la photo de votre équipe imprimée en avis de recherche. Restez aussi longtemps que vous le souhaitez ; l'équipe suivante entre par un autre couloir.",
      loungeNote:
        "Réservé aux agents en mission. Les réservations de groupe peuvent privatiser toute la salle.",
      loungeAlt1: "Le salon Safehouse avec de l'Altbier à la pression",
      loungeAlt2:
        "Des photos d'équipe en avis de recherche sur le mur du Safehouse",
    },
    hafen: {
      eyebrow: "BUREAU DE TERRAIN B · FONDÉ EN 2023",
      name: "BUREAU MEDIENHAFEN",
      blurb:
        "Trois missions grand format dans un entrepôt reconverti entre les bâtiments Gehry et le Rhin — conçues pour les grandes équipes et les opérations longues.",
      heroAlt:
        "L'entrepôt reconverti abritant le bureau Medienhafen, au bord du port",
      hoursNote:
        "Signal Lost dure 90 minutes — le dernier départ a lieu 2 heures avant la fermeture. Les jours fériés suivent les horaires du samedi.",
      bookCta: "Réserver au Medienhafen",
      ubahn: "Völklinger Straße (U71–U83) + 10 min de marche.",
      tram: "706/708/709 jusqu'à Stadttor, 6 min à pied le long du port de plaisance.",
      car: "Parking sur place derrière l'entrepôt — gratuit pour les agents en mission, code du portail dans votre e-mail de confirmation.",
      bike: "Arceaux couverts à l'entrée du quai de chargement.",
      loungeEyebrow: "LA CANTINE DU PORT",
      loungeHeading: "DÉBRIEFING AU BORD DE L'EAU",
      loungeBody:
        "La cantine du Bureau s'ouvre sur le port de plaisance : espresso et boissons fraîches avant votre briefing, tables avec vue sur le port pour le débriefing ensuite. Les opérations d'entreprise disposent de la mezzanine — écran de classement, traiteur des halles du Hafen et place pour 60 personnes.",
      loungeNote:
        "Ouvert aux agents en mission et à leurs officiers traitants. Privatisation complète possible pour les soirées.",
      loungeAlt1:
        "La cantine du port avec des tables donnant sur le port de plaisance",
      loungeAlt2: "La mezzanine aménagée pour un débriefing d'entreprise",
    },
  },

  contact: {
    eyebrow: "CANAL SÉCURISÉ",
    heading: "PRENDRE CONTACT",
    intro:
      "Modifications de réservation, projets de groupe, objets trouvés, presse — un seul formulaire atteint les deux bureaux de terrain. Nous répondons sous un jour ouvré.",
    formEyebrow: "FORMULAIRE DE TRANSMISSION CHIFFRÉ",
    name: "Nom",
    namePlaceholder: "Votre nom",
    email: "E-mail",
    emailPlaceholder: "you@email.com",
    phone: "Téléphone",
    phoneOptional: "(facultatif)",
    phonePlaceholder: "+49 …",
    office: "Bureau de terrain",
    officeAny: "Peu importe",
    officeAltstadt: "Altstadt HQ",
    officeHafen: "Bureau Medienhafen",
    message: "Message",
    messagePlaceholder: "Comment pouvons-nous vous aider ?",
    consent:
      "J'accepte que Cipher Division conserve ce message pour répondre à ma demande, conformément à la politique de confidentialité.",
    consentLinkText: "politique de confidentialité",
    error:
      "Renseignez votre nom, un e-mail valide, un message et la case de consentement — puis transmettez à nouveau.",
    submit: "Transmettre le message",
    sentHeading: "TRANSMISSION REÇUE",
    sentBody:
      "Un officier traitant répond sous un jour ouvré. Urgences le jour de la mission : appelez directement votre bureau de terrain — les numéros sont à droite.",
    officeDetails: "Détails du bureau →",
    mapBoth: "CARTE INTÉGRÉE · LES DEUX BUREAUX DE TERRAIN",
    beforeYouWrite: "AVANT D'ÉCRIRE",
    beforeYouWriteBody:
      "La plupart des questions — report, âge minimum, niveaux de peur, accessibilité — trouvent leur réponse dans la FAQ de briefing. Pour vérifier le solde d'un bon cadeau, le téléphone reste le plus rapide.",
    faqLinkText: "FAQ de briefing",
  },

  events: {
    eyebrow: "OPÉRATIONS DE GROUPE",
    heading: "DÉPLOYEZ TOUTE VOTRE UNITÉ",
    intro:
      "Jusqu'à quatre missions se déroulent en parallèle dans nos deux bureaux de terrain — 28 agents à la même heure de départ, avec le salon réservé pour votre débriefing. Les unités plus grandes tournent par vagues.",
    requestQuote: "Demander un devis",
    blocks: {
      corporate: {
        title: "ÉVÉNEMENTS D'ENTREPRISE",
        body: "Le séminaire dont on parle encore après. Missions en parallèle avec classement en direct, un débriefing animé sur la façon dont votre équipe communique vraiment sous pression, et le salon réservé pour un verre ensuite. Facturation, partenaires traiteurs et réservation compatible NDA inclus.",
        price: "À PARTIR DE 32 € / AGENT · 8–120 PERSONNES · TARIFS JOURNÉE EN SEMAINE DISPONIBLES",
        imageAlt: "Une équipe fête son évasion dans le salon",
      },
      celebration: {
        title: "OPÉRATIONS ENTERREMENT DE VIE",
        body: "Placez l'invité d'honneur au cœur du complot : une introduction de mission personnalisée avec son nom dans le briefing, une photo d'avis de recherche encadrée à emporter et, en option, un débriefing au prosecco dans le salon. Petit avertissement — les salles d'horreur ont déjà mis fin à des fiançailles. (Une fois. Paraît-il.)",
        price: "À PARTIR DE 30 € / AGENT · L'INVITÉ D'HONNEUR JOUE GRATUITEMENT DÈS 10 AGENTS",
        imageAlt: "Un groupe en tenue de mission avant son briefing",
      },
      student: {
        title: "DIVISIONS ÉTUDIANTES",
        body: "Tarif unique du dimanche au jeudi sur présentation d'une carte étudiante valide — pas de chasse aux coupons, pas de petits caractères. Parfait pour saboter un groupe de révision, régler les rivalités de résidence et les associations qui prennent la soirée jeux beaucoup trop au sérieux.",
        price: "FORFAIT 25 € / AGENT · DIM–JEU · CARTE VÉRIFIÉE À L'ENTRÉE",
        imageAlt: "Un groupe d'étudiants rassemblé autour d'une énigme",
      },
      seasonal: {
        title: "OPÉRATIONS SAISONNIÈRES",
        body: "Fêtes de fin d'année d'entreprise, prises de contrôle d'Halloween avec versions horreur rallongées, et nos sessions du Nouvel An « Final Countdown » où chaque mission se termine à minuit. Les opérations saisonnières sont complètes 6–8 semaines à l'avance — anticipez.",
        price: "DEVIS SUR MESURE · LES DEUX BUREAUX PRIVATISABLES À PARTIR DE 1 900 € / SOIRÉE",
        imageAlt: "Une salle décorée pour une fête saisonnière dans le bureau de terrain",
      },
    },
    form: {
      dialogLabel: "Demander un devis",
      /** "DEMANDE DE DEVIS · OP-CORP" */
      eyebrow: "DEMANDE DE DEVIS · {topic}",
      heading: "PARLEZ-NOUS DE VOTRE UNITÉ",
      close: "Fermer",
      date: "Date souhaitée",
      size: "Taille du groupe",
      budget: "Budget (env.)",
      budgetUnsure: "Pas encore décidé",
      budgetU500: "Moins de 500 €",
      budget500: "500 € – 1 000 €",
      budget1000: "1 000 € – 2 500 €",
      budget2500: "2 500 €+",
      email: "E-mail professionnel",
      emailPlaceholder: "you@company.com",
      notes: "Autre chose ?",
      notesPlaceholder:
        "Occasion, traiteur, tolérance à la peur variable, besoins d'accessibilité…",
      submit: "Envoyer la demande — réponse sous un jour ouvré",
      error:
        "Indiquez un e-mail professionnel valide et une taille de groupe comprise entre 8 et 120.",
      sentHeading: "DEMANDE REÇUE",
      /** "{email}" falls back to a generic phrase when none was given. */
      sentBody:
        "Notre équipe opérationnelle répond sous un jour ouvré avec un plan et un devis sur mesure. Surveillez {email} — et votre dossier spam, nous avons l'air suspects.",
      sentFallbackEmail: "votre boîte de réception",
    },
  },

  vouchers: {
    eyebrow: "BONS CADEAUX",
    heading: "RECRUTEZ QUELQU'UN QUE VOUS AIMEZ",
    intro:
      "Un dossier de mission scellé, livré par e-mail en quelques minutes ou sous forme de fichier imprimable. Valable 3 ans, utilisable sur n'importe quelle mission dans l'un ou l'autre bureau de terrain.",
    tiersLabel: "Formules de bon cadeau",
    tiers: {
      duo: {
        name: "DOSSIER DUO",
        desc: "Une mission pour deux agents. N'importe quelle salle, n'importe quel bureau — le premier ordre de mission classique.",
      },
      squad: {
        name: "DOSSIER ÉQUIPE",
        desc: "Une opération à quatre agents. Assez de bras pour les grandes salles, moins cher par tête.",
      },
      open: {
        name: "MONTANT LIBRE",
        desc: "Un bon d'une valeur de 50 € à 200 €. À dépenser en missions, en options ou au salon.",
        priceLabel: "Vous choisissez",
      },
    },
    personalizeLabel: "Personnalisez votre bon cadeau",
    personalizeHeading: "PERSONNALISEZ LE DOSSIER",
    amount: "Montant",
    recipientName: "Nom du destinataire",
    recipientPlaceholder: "Futur agent",
    yourMessage: "Votre message",
    /** "(84 caractères restants)" */
    charactersLeft: "({n} caractères restants)",
    messagePlaceholder: "Votre première mission, si vous l'acceptez…",
    delivery: "Livraison",
    deliveryLabel: "Mode de livraison",
    emailTitle: "E-mail instantané",
    emailDesc:
      "Dossier scellé dans sa boîte de réception en quelques minutes — ou programmé pour la date de votre choix.",
    pdfTitle: "PDF imprimable",
    pdfDesc: "Design de dossier au format A5, prêt à plier dans une enveloppe. Vous imprimez, vous remettez.",
    /** "Acheter ce bon cadeau — 84 €" */
    buy: "Acheter ce bon cadeau — {price}",
    previewLabel: "Aperçu du bon cadeau",
    /** "APERÇU EN DIRECT · LIVRAISON PAR E-MAIL" */
    previewEyebrow: "APERÇU EN DIRECT · {delivery}",
    deliveryEmail: "LIVRAISON PAR E-MAIL",
    deliveryPdf: "PDF IMPRIMABLE",
    topSecret: "TOP SECRET",
    /** "BON DE MISSION · DOSSIER DUO" */
    previewTier: "BON DE MISSION · {tier}",
    previewNameFallback: "AGENT [NOM]",
    previewMessageFallback:
      "Votre première mission, si vous l'acceptez, vous attend derrière une porte anonyme à Düsseldorf.",
    redemptionEyebrow: "COMMENT UTILISER LE BON",
    redemption1:
      "La personne choisit n'importe quelle mission et n'importe quel créneau dans la console de réservation.",
    redemption1LinkText: "la console de réservation",
    redemption2:
      "Le code du bon est saisi à l'étape 4 — sa valeur est déduite du total instantanément.",
    redemption3:
      "Le solde restant demeure sur le code pour la prochaine fois. Valable 3 ans à compter de l'achat.",
  },

  missionPage: {
    breadcrumbLabel: "Fil d'Ariane",
    breadcrumbHome: "ACCUEIL",
    breadcrumbFiles: "DOSSIERS",
    galleryLabel: "Galerie de la mission",
    /** "PIÈCE A-01 CHAMBRE FORTE" */
    evidence: "PIÈCE {label}",
    showShot: "Afficher {label}",
    shotVault: "A-01 CHAMBRE FORTE",
    shotCorridor: "A-02 COULOIR",
    shotOffice: "A-03 BUREAU",
    shotTeam: "A-04 ÉQUIPE",
    /** "4,9 · 612 débriefings" */
    ratingSummary: "{rating} · {count} débriefings",
    ratingAria: "{rating} étoiles sur 5",
    /** "Réserver cette mission — à partir de 28 €" */
    bookFrom: "Réserver cette mission — à partir de {price} €",
    giftVoucher: "Offrir en bon cadeau",
    agents: "AGENTS",
    duration: "DURÉE",
    durationUnit: "MIN",
    minAge: "ÂGE MINIMUM",
    fearLevel: "NIVEAU DE PEUR",
    difficulty: "DIFFICULTÉ",
    /** "3,5 / 5" */
    difficultyValue: "{value} / 5",
    languages: "LANGUES",
    accessibilityDefault:
      "Les notes d'accessibilité de cette mission sont disponibles sur demande — appelez votre bureau de terrain et nous les parcourrons avec vous à l'avance.",
    briefingLabel: "Briefing de mission",
    briefingEyebrow: "BRIEFING DE MISSION",
    stillsEyebrow: "CLICHÉS DE SURVEILLANCE",
    stillAlt: "Photo de plateau de la mission",
    /** "DÉBRIEFINGS RÉCENTS · CD-01" */
    recentDebriefs: "DÉBRIEFINGS RÉCENTS · {code}",
    relatedLabel: "Missions liées",
    relatedEyebrow: "DOSSIERS LIÉS",
    /** "2–5 AGENTS · 75 MIN · MEDIENHAFEN" */
    relatedMeta: "{players} AGENTS · {duration} MIN · {office}",
    /** "À partir de 28 €/agent" */
    stickyFrom: "À partir de {price} €/agent",
    stickyCta: "Vérifier les disponibilités",
    comingSoonNote:
      "Ce dossier est encore classé. La réservation ouvrira à la déclassification de la mission.",
    detail: {
      "CD-01": {
        heading: "SOIXANTE MINUTES D'OBSCURITÉ",
        synopsis:
          "Ce soir à 23:47, la chambre forte privée de la Rheinbank bascule sur son générateur de secours pendant exactement soixante minutes. Le bien de notre client — un registre capable de briser trois carrières et de déclencher une guerre — se trouve dans le coffre 7. Vous êtes l'équipe. La panne est votre fenêtre. Quand la lumière reviendra, vous n'aurez jamais été là.",
        briefing1:
          "Vous entrez par le couloir de service au moment où le générateur démarre. À partir de là, c'est vous contre les systèmes homme-mort de la banque : un sol codé en pression, une serrure à cadran que personne n'a crochetée depuis quarante ans, et un poste de sécurité censé être vide. Blackout est notre mission la plus réservée — rythme de casse, zéro sursaut, et un final impliquant une porte de chambre forte de deux tonnes dont les agents parlent pendant des semaines.",
        briefing2:
          "Conçue pour les équipes mixtes : des parcours d'énigmes parallèles font que personne ne reste à regarder. Les débutants s'échappent environ une fois sur deux. Les vétérans visent le record du bureau — 41:12, établi par une équipe de comptables.",
        accessibility:
          "Entièrement de plain-pied. Un passage à ramper dispose d'un itinéraire alternatif ; les effets stroboscopiques peuvent être désactivés sur demande au briefing. Les agents malentendants reçoivent toutes les informations audio à l'écrit.",
        review1:
          "« La révélation de la porte du coffre nous a tous les six coupé le souffle. Les énigmes sont justes — difficiles, mais jamais aléatoires. »",
        review1By: "AGENT T. · JUIL. 2026",
        review2:
          "« Fait en duo — intense mais faisable. Les indices du maître du jeu tombaient au bon moment, jamais condescendants. »",
        review2By: "AGENT R. · JUIN 2026",
      },
    },
  },

  booking: {
    eyebrow: "CONSOLE DE RÉSERVATION",
    heading: "RÉSERVEZ VOTRE MISSION",
    /** "HABILITATION 46 %" */
    clearance: "HABILITATION {pct} %",
    progressLabel: "Progression de la réservation",
    phase1: "PHASE 01 · AFFECTATION",
    phase2: "PHASE 02 · FENÊTRE DE MISSION",
    phase3: "PHASE 03 · ÉQUIPE",
    phase4: "PHASE 04 · IDENTITÉ",
    phase5: "PHASE 05 · FINANCEMENT",
    phase6: "PHASE 06 · DÉPLOYÉ",

    stepMission: "Mission",
    stepDateTime: "Date & heure",
    stepTeam: "Équipe & tarif",
    stepDetails: "Coordonnées",
    stepPayment: "Paiement",
    stepConfirmed: "Confirmé",

    holdLabel: "CRÉNEAU RÉSERVÉ",
    holdAria: "Temps restant sur votre réservation de créneau",
    back: "← Retour",
    next1: "Continuer vers date & heure →",
    next2: "Continuer vers l'équipe →",
    next3: "Continuer vers les coordonnées →",
    next4: "Continuer vers le paiement →",
    /** "Payer 136 € & confirmer" */
    next5: "Payer {total} € & confirmer",
    hint1: "SÉLECTIONNEZ UNE MISSION POUR CONTINUER",
    hint2: "CHOISISSEZ UN JOUR ET UN CRÉNEAU",
    hint4: "REMPLISSEZ LES CHAMPS REQUIS",

    step1: {
      heading: "1 · CHOISIR BUREAU & MISSION",
      officeFilterLabel: "Filtrer par bureau de terrain",
      categoryFilterLabel: "Filtrer par type de mission",
      allOffices: "Tous les bureaux",
      allTypes: "Tous les types",
      missionListLabel: "Missions disponibles",
      assigned: "ASSIGNÉE",
      fear: "PEUR",
      /** "à partir de 28 €" — le prix de la salle en équipe complète. */
      from: "à partir de {price} €",
      /** "2–6 AGENTS · 60 MIN" */
      meta: "{players} AGENTS · {duration} MIN",
      empty:
        "Aucune mission ne correspond à ces filtres — élargissez le bureau ou le type.",
    },

    step2: {
      heading: "2 · CHOISIR DATE & HEURE",
      change: "Modifier",
      previousMonth: "Mois précédent",
      nextMonth: "Mois suivant",
      calendarLabel: "Choisissez un jour",
      mon: "LUN",
      tue: "MAR",
      wed: "MER",
      thu: "JEU",
      fri: "VEN",
      sat: "SAM",
      sun: "DIM",
      legendAvailable: "Disponible",
      legendFew: "Peu de créneaux",
      legendBooked: "Complet",
      legendPast: "Passé · hors période de réservation",
      dayAvailable: "disponible",
      dayFew: "peu de créneaux",
      dayBooked: "complet",
      dayPast: "passé",
      dayCutoff: "hors période de réservation",
      slotsLabel: "Créneaux disponibles",
      selectDay: "CHOISISSEZ UN JOUR CI-DESSUS",
      slotOpen: "LIBRE",
      slotLast: "DERNIER CRÉNEAU",
      slotBooked: "RÉSERVÉ",
      slotAvailableAria: "disponible",
      slotFewAria: "dernier créneau",
      slotBookedAria: "réservé",
      maintenance: "AUCUN CRÉNEAU CE JOUR — SALLE EN MAINTENANCE",
      /** "Essayer le 23 JUIL." */
      tryDay: "Essayer {date}",
      /** "FENÊTRE DE MISSION VERROUILLÉE · 22 JUILLET · 14:30" */
      locked: "FENÊTRE DE MISSION VERROUILLÉE · {day} · {time}",
      loading: "Vérification des disponibilités…",
    },

    step3: {
      heading: "3 · TAILLE D'ÉQUIPE & TARIF",
      teamSize: "Combien d'agents ?",
      decrease: "Un agent de moins",
      increase: "Un agent de plus",
      /** "OPERATION BLACKOUT DÉPLOIE 2–6 AGENTS" */
      capacity: "{room} DÉPLOIE {min}–{max} AGENTS",
      /** "Bonus d'équipe actif — 13 € de moins par agent qu'en duo." */
      squadBonus: "Bonus d'équipe actif — {saving} € de moins par agent qu'en duo.",
      soloHint:
        "Recrutez plus d'agents — les équipes de 6–7 ne paient que 28 € par agent.",
      rateLabel: "Choisissez votre tarif",
      standard: "Standard",
      standardDesc:
        "Report gratuit jusqu'à 72 heures avant votre créneau. Tout ce dont la plupart des équipes ont besoin.",
      flex: "Flex",
      flexDesc:
        "Reportez autant de fois que vous le souhaitez, jusqu'à 72 heures avant. 3 € par agent en plus.",
      flexSurcharge: "+ 3 € par agent",
      compareShow: "Comparer les deux tarifs",
      compareHide: "Masquer la comparaison",
      compareFeature: "Ce que vous obtenez",
      compareStandard: "Standard",
      compareFlex: "Flex",
      compareReschedule: "Report avant 72 h",
      compareRescheduleStd: "Une fois, gratuit",
      compareRescheduleFlex: "Illimité",
      compareInside: "À moins de 72 heures",
      compareInsideStd: "Bon cadeau, au cas par cas",
      compareInsideFlex: "Bon cadeau, garanti",
      comparePrice: "Prix par agent",
      comparePriceStd: "Tarif de la grille",
      comparePriceFlex: "Tarif de la grille + 3 €",
    },

    step4: {
      heading: "4 · COORDONNÉES DE L'AGENT PRINCIPAL",
      intro:
        "Une seule personne est notre contact pour toute l'équipe — en général celle qui réserve.",
      name: "Nom complet",
      namePlaceholder: "Ada Berger",
      nameError:
        "Indiquez le nom de l'agent principal — il figure sur le billet de mission.",
      email: "E-mail",
      emailPlaceholder: "ada@email.com",
      emailError:
        "Cet e-mail semble incomplet — c'est là que nous envoyons votre billet et votre QR code.",
      phone: "Téléphone",
      phoneHint: "(uniquement pour le jour J)",
      phonePlaceholder: "+49 170 000 0000",
      callsign: "Indicatif d'équipe",
      callsignHint: "(imprimé sur votre billet)",
      callsignPlaceholder: "ex. VELVET FOX",
      generateCallsign: "Générer un indicatif",
      voucher: "Code cadeau ou code agent",
      voucherPlaceholder: "ex. AGENT10",
      applyVoucher: "Appliquer le code",
      /** "✓ Code AGENT10 appliqué — 10 % de remise, soit 14 € d'économie." */
      voucherOk:
        "Code {code} appliqué — {percent} % de remise, soit {saving} € d'économie.",
      voucherBad:
        "Ce code n'est pas dans notre système. Vérifiez l'orthographe sur votre bon — les codes font 7 caractères, sans espace.",
      consent:
        "J'accepte que Cipher Division conserve ces informations pour traiter et confirmer ma réservation, conformément à la politique de confidentialité.",
      consentLinkText: "politique de confidentialité",
      consentError:
        "Ce consentement est nécessaire pour traiter la réservation — cochez la case pour continuer.",
      checksLabel: "Informations requises",
      checkName: "NOM",
      checkEmail: "E-MAIL",
      checkPhone: "TÉLÉPHONE · OPT",
      checkConsent: "CONSENTEMENT",
    },

    step5: {
      heading: "5 · PAIEMENT",
      methodLabel: "Moyen de paiement",
      card: "Carte bancaire",
      cardSub: "Confirmation immédiate",
      cardBadge: "VISA · MC",
      paypal: "PayPal",
      paypalSub: "Payer avec votre compte",
      paypalBadge: "PAYPAL",
      giropay: "Giropay",
      giropaySub: "Virement bancaire allemand",
      giropayBadge: "GIROPAY",
      cardNumber: "Numéro de carte",
      cardNumberPlaceholder: "4242 4242 4242 4242",
      expiry: "Expiration",
      expiryPlaceholder: "MM / YY",
      cvc: "CVC",
      cvcPlaceholder: "123",
      demoNote:
        "Paiement de démonstration — aucun montant n'est prélevé et aucune donnée de carte n'est collectée ni transmise.",
      trustEncrypted: "Paiement chiffré 256 bits",
      trustReschedule: "Report gratuit jusqu'à 72 h",
      trustInstant: "Confirmation immédiate par e-mail",
      /** "Paiement au nom de Ada Berger" */
      trustPayer: "Paiement au nom de {name}",
      payerFallback: "l'agent principal",
      /** "Votre créneau de 14:30 vient d'être pris par une autre équipe." */
      takenHeading: "Votre créneau de {time} vient d'être pris par une autre équipe.",
      takenBody:
        "Rien n'a été débité. Vos coordonnées et votre équipe sont enregistrées — choisissez un nouveau créneau et vous reviendrez directement ici.",
      takenCta: "Choisir un nouveau créneau",
    },

    step6: {
      /** "MISSION CONFIRMÉE · CD-2607-0522" */
      confirmed: "MISSION CONFIRMÉE · {reference}",
      /** "22 JUILLET 2026 · 14:30 · 4 AGENTS · ALTSTADT" */
      summary: "{when} · {players} AGENTS · {office}",
      /** "INDICATIF · VELVET FOX" */
      callsign: "INDICATIF · {callsign}",
      stamp: "HABILITATION ACCORDÉE",
      qrLabel: "QR code du billet",
      addCalendar: "+ Ajouter au calendrier",
      share: "Partager avec votre équipe",
      resend: "Renvoyer le billet par e-mail",
      agentNumberLabel: "VOTRE NUMÉRO D'AGENT",
      agentNumberNote: "Recruté dans la Division aujourd'hui",
      recordLabel: "RECORD DE LA SALLE",
      recordNote: "Battez-le et votre indicatif ira sur le mur",
      escapeRateLabel: "TAUX D'ÉVASION",
      escapeRateNote: "des équipes débutantes s'en sortent",
      checklistHeading: "CHECKLIST AVANT MISSION",
      /** "Présentez-vous 15 minutes en avance à ALTSTADT — Kurze Straße 12." */
      check1: "Présentez-vous 15 minutes en avance à {office} — {address}.",
      check2:
        "Apportez le QR code ci-dessus et une pièce d'identité avec photo par réservation.",
      check3:
        "Chaussures fermées. Des casiers sont prévus pour les sacs et les manteaux.",
      check4:
        "En retard ? Appelez le bureau de terrain — nous gardons la salle quand c'est possible.",
      backHome: "← Retour au quartier général",
    },

    summary: {
      heading: "MANIFESTE DE MISSION",
      mission: "Mission",
      office: "Bureau de terrain",
      when: "Date & heure",
      notSelected: "Non sélectionné",
      team: "Équipe",
      /** "4 agents" */
      agents: "{n} agents",
      rate: "Tarif",
      rateStandard: "Standard",
      rateFlex: "Flex",
      /** "4 × 34 €" */
      lineItem: "{players} × {per} €",
      subtotal: "Sous-total",
      /** "Code AGENT10 (−10 %)" */
      voucherLine: "Code {code} (−{percent} %)",
      total: "Total",
      vatNote: "TVA incluse. Aucuns frais de réservation.",
    },

    expiry: {
      eyebrow: "RÉSERVATION LIBÉRÉE",
      heading: "VOTRE RÉSERVATION DE CRÉNEAU A EXPIRÉ",
      body: "Nous avons gardé votre créneau pendant 15 minutes, puis nous l'avons libéré pour d'autres équipes. Votre mission, la taille de votre équipe et vos coordonnées sont enregistrées — choisissez simplement un nouveau créneau.",
      cta: "Choisir un nouveau créneau",
    },
  },
};
