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
};
