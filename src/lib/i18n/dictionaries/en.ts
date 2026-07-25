/**
 * English is the source language: every other dictionary is a translation of
 * this file and must mirror its shape exactly (enforced by the `Dictionary`
 * type in `../dictionaries.ts`).
 */
export const en = {
  meta: {
    title: "Cipher Division — Escape Rooms in Düsseldorf",
    description:
      "Premium escape missions in Düsseldorf. Two field offices, seven active operations. Recruiting agents daily.",
  },

  common: {
    brand: "CIPHER DIVISION",
    brandTagline: "DÜSSELDORF FIELD OFFICE",
    homeAriaLabel: "Cipher Division home",
    skipToContent: "Skip to content",
  },

  nav: {
    mainLabel: "Main",
    menuLabel: "Menu",
    languageLabel: "Language",
    locations: "Locations",
    rooms: "Escape Rooms",
    booking: "Booking",
    events: "Events & Groups",
    contact: "Contact",
    cta: "Book a Mission",
    altstadt: "Altstadt — HQ",
    hafen: "Medienhafen — Bureau",
    allRooms: "All missions",
    vouchers: "Gift Vouchers",
    book: "Book now",
    codeFiles: "FILES",
  },

  hero: {
    label: "Hero",
    status: "RECRUITMENT ACTIVE · CLEARANCE NOT REQUIRED",
    /** Rendered with `white-space: pre-line`; the line break is intentional. */
    headline: "YOUR MISSION\nBEGINS HERE",
    headlineAria: "Your mission begins here",
    body: "Sixty minutes. One locked room. A story that treats you like the operative you always suspected you were. Seven live missions across two Düsseldorf field offices.",
    bookCta: "Book a mission",
    trailerCta: "Watch the trailer",
    officePickerLabel: "CHOOSE YOUR FIELD OFFICE",
    officeAltstadt: "Altstadt",
    officeHafen: "Medienhafen",
    imageAlt:
      "A dimly lit corridor leading to a heavy vault door inside a Cipher Division field office",
  },

  trailer: {
    dialogLabel: "Mission trailer",
    slate: "FIELD FOOTAGE · CD/TRAILER/2026",
    close: "Close trailer",
    posterAlt: "Still frame from the Cipher Division mission trailer",
  },

  awards: {
    label: "Ratings and awards",
    googleStarsAria: "4.9 out of 5 stars",
    googleReviews: "Google · 2,347 reviews",
    tripadvisor: "Tripadvisor",
    tripadvisorSub: "Travelers' Choice 2025",
    tera: "TERA Award",
    teraSub: "Best Immersion, Germany 2025",
    agents: "40,000+ agents",
    agentsSub: "recruited since 2019",
  },

  agency: {
    label: "The Agency",
    eyebrow: "FILE 00 · THE AGENCY",
    heading:
      "AN AGENCY THAT DOESN'T EXIST, RECRUITING PEOPLE WHO WERE NEVER HERE",
    body: "Cipher Division operates from two unmarked addresses in Düsseldorf. Behind each door: a fully built world — sets designed by film scenographers, puzzles engineered by a former intelligence analyst, and a game master watching your every move. You get sixty to ninety minutes. The clock does not negotiate.",
    link: "Browse the case files ↓",
    statMissions: "MISSIONS RUN",
    statAgents: "AGENTS RECRUITED",
    statRate: "ESCAPE RATE",
  },

  steps: {
    label: "How it works",
    eyebrow: "STANDARD OPERATING PROCEDURE",
    heading: "THREE STEPS TO DEPLOYMENT",
    /** "STEP 01" — `{n}` is the zero-padded step number. */
    stepNumber: "STEP {n}",
    less: "− Less",
    more: "+ More info",
    pricing: "+ Pricing explained",
    items: {
      assemble: {
        title: "ASSEMBLE YOUR TEAM",
        body: "2 to 7 agents per mission. Friends, family, colleagues — anyone over the minimum age listed on the case file.",
        more: "Larger group? Up to four missions can run in parallel across both offices — 28 agents at once, same start time. See Events & Groups for anything bigger.",
      },
      pick: {
        title: "PICK DATE & MISSION",
        body: "Live availability, instant confirmation. Pay online or reserve with a card — you only pay the full amount 72 hours before deployment.",
        more: "Pricing scales with team size: from €28/agent in teams of 6–7 up to €42/agent as a duo. The exact matrix is shown before you pay — no fees added at checkout.",
      },
      report: {
        title: "REPORT & PLAY",
        body: "Arrive 15 minutes early for your briefing. Then the door locks, the timer starts, and the story stops being fiction.",
        more: "A game master follows your mission on camera and feeds you intel only if you ask. No phones, no prior knowledge needed — everything you need is in the room.",
      },
    },
  },

  missions: {
    label: "Escape rooms",
    eyebrow: "ACTIVE CASE FILES",
    heading: "CHOOSE YOUR MISSION",
    filterLabel: "Filter by field office",
    filterAll: "All offices",
    filterAltstadt: "Altstadt HQ",
    filterHafen: "Medienhafen",
    /** "CASE FILE CD-01" — `{code}` is the room's case-file code. */
    caseFile: "CASE FILE {code}",
    classified: "CLASSIFIED",
    /** "DECLASSIFIED OCT 2026" — `{eta}` is the release window. */
    declassified: "DECLASSIFIED {eta}",
    agentsLabel: "AGENTS",
    durationLabel: "DURATION",
    durationUnit: "MIN",
    fearLabel: "FEAR LEVEL",
    /** Accessible name for the fear dial. `{n}` is 1–5. */
    fearAria: "Fear level {n} of 5",
    declassifyHint: "Hover to declassify",
    viewMission: "View mission",
    bookMission: "Book this mission",
    tagAdventure: "ADVENTURE",
    tagHorror: "HORROR",
    tagComingSoon: "COMING SOON",
    officeAltstadt: "ALTSTADT",
    officeHafen: "MEDIENHAFEN",
  },

  rooms: {
    "CD-01": {
      name: "OPERATION BLACKOUT",
      hook: "Cut the power. Crack the vault. Vanish before the grid comes back online.",
      imageAlt: "A darkened bank vault mid-heist, torchlight across the dial",
    },
    "CD-02": {
      name: "THE MIDNIGHT COURIER",
      hook: "A dead drop went wrong. The package is still somewhere in Room 402.",
      imageAlt: "A cold-war era hotel room with a packed suitcase and rotary phone",
    },
    "CD-03": {
      name: "VAULT SIEBEN",
      hook: "Seven doors under the Rhine. One combination nobody wrote down.",
      imageAlt: "A long bank vault corridor lined with numbered steel doors",
    },
    "CD-04": {
      name: "SIGNAL LOST",
      hook: "A listening station stopped answering. You are the ones they send in.",
      imageAlt: "An abandoned radio listening station beside an antenna field",
    },
    "CD-05": {
      name: "ASYLUM PROTOCOL",
      hook: "Patient 23 never existed. So who keeps signing the logbook?",
      imageAlt: "An abandoned asylum ward with rusted bed frames and peeling walls",
    },
    "CD-06": {
      name: "THE ARCHIVIST",
      hook: "He kept a file on everyone in this city. Yours is already open.",
      imageAlt: "Towering archive shelves receding into darkness",
    },
    "CD-07": {
      name: "DEAD FREQUENCY",
      hook: "The broadcast ended in 1987. Last night it started again.",
      imageAlt: "A vintage broadcast studio with a lit ON AIR sign",
    },
    "CD-08": {
      name: "PROJECT LAZARUS",
      hook: "████████ ██ ███ █████████ ████. ████████ 2026.",
      imageAlt: "Redacted mission imagery",
    },
  },

  testimonials: {
    label: "Testimonials",
    eyebrow: "DEBRIEF TRANSCRIPTS",
    items: {
      one: {
        quote:
          "“WE'VE DONE THIRTY ROOMS ACROSS EUROPE. NOTHING TOUCHES THE SET DESIGN IN ASYLUM PROTOCOL.”",
        attribution: "AGENT M. · COLOGNE · ★★★★★",
      },
      two: {
        quote:
          "“OUR TEAM OF SIX STILL TALKS ABOUT THE VAULT DOOR MOMENT. BEST OFFSITE WE'VE EVER RUN.”",
        attribution: "AGENT K. · CORPORATE OP · ★★★★★",
      },
      three: {
        quote:
          "“ESCAPED SIGNAL LOST WITH 40 SECONDS LEFT. MY HANDS WERE SHAKING. BOOKING THE NEXT ONE.”",
        attribution: "AGENT S. · DÜSSELDORF · ★★★★★",
      },
    },
  },

  faq: {
    label: "Frequently asked questions",
    eyebrow: "INTELLIGENCE BRIEFING",
    heading: "QUESTIONS, ANSWERED",
    groups: {
      booking: {
        label: "BOOKING",
        items: {
          howFarAhead: {
            q: "How far ahead should I book?",
            a: "Weekday slots are usually open 1–2 days out. Friday and Saturday evenings sell out about a week ahead. Book online anytime — the calendar shows live availability.",
          },
          reschedule: {
            q: "Can I reschedule or cancel?",
            a: "Standard bookings can be rescheduled up to 72 hours before your slot, free of charge. Flex Rate bookings (+€3/agent) can be moved as often as you like up to 72h before. Inside 72 hours, contact us — we convert unavoidable cancellations into a voucher.",
          },
          payOnline: {
            q: "Do I need to pay online?",
            a: "You can pay the full amount online, or reserve with a card and pay at the field office. Groups of 6+ pay online to hold the slot.",
          },
        },
      },
      safety: {
        label: "SAFETY",
        items: {
          locked: {
            q: "Are the rooms actually locked?",
            a: "No. Every room has an emergency exit that opens from the inside at all times, and a game master watches your mission from the first second to the last.",
          },
          scary: {
            q: "How scary are the horror missions?",
            a: "Check the fear dial on each case file. Level 4–5 missions use live actors, darkness and sudden sound. Nobody touches you without the consent option you choose at briefing, and you can pause any mission with a single word.",
          },
          minimumAge: {
            q: "Is there a minimum age?",
            a: "Adventure missions: 10+ (under 16 with an adult in the room). Horror missions: 16+, no exceptions — ID may be checked.",
          },
        },
      },
      pricing: {
        label: "PRICING",
        items: {
          cost: {
            q: "What does a mission cost?",
            a: "From €28 per agent in teams of 6–7, up to €42 per agent as a duo. The full matrix is displayed in step 3 of booking, before any payment.",
          },
          discounts: {
            q: "Do you offer student or group discounts?",
            a: "Students play Sunday–Thursday for a flat €25/agent with valid ID. Corporate and groups of 12+ get custom rates — see Events & Groups.",
          },
        },
      },
      accessibility: {
        label: "ACCESSIBILITY",
        items: {
          wheelchair: {
            q: "Are the missions wheelchair accessible?",
            a: "Operation Blackout, The Midnight Courier and Vault Sieben are fully step-free. Each case file lists detailed accessibility notes; call us and we will walk you through any mission in advance.",
          },
          languages: {
            q: "Which languages can we play in?",
            a: "Every mission runs in English, German and French. Choose your briefing language during booking — in-room text is bilingual EN/DE with FR audio support.",
          },
        },
      },
    },
  },

  bookCta: {
    label: "Book now",
    heading: "THE CLOCK IS ALREADY RUNNING",
    body: "Missions from €28 per agent. Weekend slots clear fast — Friday and Saturday evenings sell out roughly a week ahead.",
    cta: "Book a mission",
  },

  cookies: {
    label: "Cookie consent",
    body: "We use cookies for booking analytics only — no ad tracking.",
    details: "Details",
    decline: "Decline",
    accept: "Accept",
  },

  footer: {
    blurb:
      "Premium escape missions in Düsseldorf. Two field offices, seven active operations. Recruiting agents daily.",
    viewOnMap: "View on map →",
    offices: {
      altstadt: {
        tag: "FIELD OFFICE A",
        name: "Altstadt HQ",
        hours1: "MON–THU 14:00–22:00",
        hours2: "FRI–SUN 10:00–23:30",
      },
      hafen: {
        tag: "FIELD OFFICE B",
        name: "Medienhafen Bureau",
        hours1: "MON–THU 15:00–22:00",
        hours2: "FRI–SUN 10:00–23:30",
      },
    },
    newsletter: {
      eyebrow: "INTEL BRIEFINGS",
      body: "New missions, seasonal operations and agent-only offers. One email a month, no noise.",
      emailLabel: "Email address",
      emailPlaceholder: "agent@email.com",
      submit: "Enlist",
      success: "Cleared. Your first briefing arrives within the week.",
    },
    copyright: "© 2026 CIPHER DIVISION GMBH · DÜSSELDORF",
    imprint: "Imprint",
    privacy: "Privacy",
    terms: "Terms",
    adminAccess: "FIELD OFFICE ACCESS",
  },

  locations: {
    shared: {
      coordinates: "COORDINATES",
      hours: "HOURS OF OPERATION",
      routes: "INFILTRATION ROUTES",
      missionsHere: "MISSIONS AT THIS OFFICE",
      /** "MAP EMBED · 51.2254° N, 6.7723° E" */
      mapEmbed: "MAP EMBED · {coords}",
      monThu: "MON – THU",
      friday: "FRIDAY",
      saturday: "SATURDAY",
      sunday: "SUNDAY",
      ubahn: "U-Bahn:",
      tram: "Tram:",
      car: "Car:",
      bike: "Bike:",
      /** "2–6 AGENTS · 60 MIN · FEAR 2/5" */
      roomMeta: "{players} AGENTS · {duration} MIN · FEAR {fear}/5",
      roomMetaSoon: "DECLASSIFIED {eta}",
    },
    altstadt: {
      eyebrow: "FIELD OFFICE A · EST. 2019",
      name: "ALTSTADT HQ",
      blurb:
        "Four missions behind an unmarked door, two minutes from the Rathaus — hidden in plain sight in the longest bar in the world.",
      heroAlt: "The unmarked entrance to Cipher Division's Altstadt field office",
      hoursNote:
        "Last mission starts 90 minutes before close. Public holidays run Saturday hours.",
      bookCta: "Book at Altstadt HQ",
      ubahn: "Heinrich-Heine-Allee (U70–U79), 4 min on foot.",
      tram: "703/706/712–715 to Rathaus, 2 min.",
      car: "Parkhaus Altstadt (Grabbeplatz), 3 min — we validate 2 hours for mission bookings.",
      bike: "Racks directly outside the unmarked door. Look for the brass plate.",
      loungeEyebrow: "THE SAFEHOUSE LOUNGE",
      loungeHeading: "DEBRIEF OVER ALTBIER",
      loungeBody:
        "Every mission at Altstadt HQ ends in the Safehouse — our in-house lounge with local Altbier on tap, coffee from a roaster two streets over, and your team photo printed as a wanted poster. Stay as long as you like; the next crew enters through a different corridor.",
      loungeNote: "Open to playing agents only. Group bookings can reserve the whole room.",
      loungeAlt1: "The Safehouse lounge with Altbier on tap",
      loungeAlt2: "Wanted-poster team photos on the Safehouse wall",
    },
    hafen: {
      eyebrow: "FIELD OFFICE B · EST. 2023",
      name: "MEDIENHAFEN BUREAU",
      blurb:
        "Three large-format missions in a converted warehouse between the Gehry buildings and the Rhine — built for bigger crews and longer operations.",
      heroAlt:
        "The converted warehouse housing the Medienhafen bureau, beside the harbour",
      hoursNote:
        "Signal Lost runs 90 minutes — last start is 2 hours before close. Public holidays run Saturday hours.",
      bookCta: "Book at Medienhafen",
      ubahn: "Völklinger Straße (U71–U83) + 10 min walk.",
      tram: "706/708/709 to Stadttor, 6 min on foot along the marina.",
      car: "On-site lot behind the warehouse — free for playing agents, gate code in your confirmation email.",
      bike: "Covered racks at the loading dock entrance.",
      loungeEyebrow: "THE HARBOUR CANTEEN",
      loungeHeading: "DEBRIEF ON THE WATER",
      loungeBody:
        "The Bureau's canteen opens onto the marina: espresso and cold drinks before your briefing, harbour-view tables for the debrief after. Corporate ops get the mezzanine — leaderboard screen, catering from the Hafen food halls, and room for 60.",
      loungeNote:
        "Open to playing agents and their handlers. Full venue hire available for evening events.",
      loungeAlt1: "The harbour canteen with marina-view tables",
      loungeAlt2: "The mezzanine set up for a corporate debrief",
    },
  },

  contact: {
    eyebrow: "SECURE CHANNEL",
    heading: "MAKE CONTACT",
    intro:
      "Booking changes, group plans, lost property, press — one form reaches both field offices. We reply within one working day.",
    formEyebrow: "ENCRYPTED TRANSMISSION FORM",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    phone: "Phone",
    phoneOptional: "(optional)",
    phonePlaceholder: "+49 …",
    office: "Field office",
    officeAny: "Either / not sure",
    officeAltstadt: "Altstadt HQ",
    officeHafen: "Medienhafen Bureau",
    message: "Message",
    messagePlaceholder: "What can we help with?",
    consent:
      "I agree that Cipher Division stores this message to answer my request, per the privacy policy.",
    consentLinkText: "privacy policy",
    error:
      "Fill in your name, a valid email, a message, and the consent box — then transmit again.",
    submit: "Transmit message",
    sentHeading: "TRANSMISSION RECEIVED",
    sentBody:
      "A handler replies within one working day. Urgent day-of-mission issues: call your field office directly — numbers on the right.",
    officeDetails: "Office details →",
    mapBoth: "MAP EMBED · BOTH FIELD OFFICES",
    beforeYouWrite: "BEFORE YOU WRITE",
    beforeYouWriteBody:
      "Most questions — rescheduling, age limits, fear levels, accessibility — are answered in the briefing FAQ. Voucher balance checks go fastest by phone.",
    faqLinkText: "briefing FAQ",
  },

  events: {
    eyebrow: "GROUP OPERATIONS",
    heading: "DEPLOY YOUR WHOLE UNIT",
    intro:
      "Up to four missions run in parallel across our two field offices — 28 agents at the same start time, with the lounge reserved for your debrief. Larger units rotate in waves.",
    requestQuote: "Request a quote",
    blocks: {
      corporate: {
        title: "CORPORATE TEAM EVENTS",
        body: "The offsite people actually talk about afterwards. Parallel missions with live leaderboard, a facilitated debrief on how your team really communicates under pressure, and the lounge reserved for drinks after. Invoicing, catering partners and NDA-friendly booking included.",
        price: "FROM €32 / AGENT · 8–120 PEOPLE · WEEKDAY DAYTIME RATES AVAILABLE",
        imageAlt: "A team celebrating an escape in the lounge",
      },
      celebration: {
        title: "BACHELOR & BACHELORETTE OPS",
        body: "Put the guest of honour at the centre of the conspiracy: a personalised mission intro with their name in the briefing, a framed wanted-poster photo to take home, and optional prosecco debrief in the lounge. Fair warning — the horror rooms have ended engagements. (Once. Allegedly.)",
        price: "FROM €30 / AGENT · GUEST OF HONOUR PLAYS FREE FROM 10 AGENTS",
        imageAlt: "A celebration group in mission gear before their briefing",
      },
      student: {
        title: "STUDENT DIVISIONS",
        body: "Flat rate Sunday to Thursday with a valid student ID — no coupon hunting, no fine print. Perfect for study-group sabotage, dorm rivalries and societies that take game night far too seriously.",
        price: "FLAT €25 / AGENT · SUN–THU · ID CHECKED AT THE DOOR",
        imageAlt: "A student group gathered around a puzzle",
      },
      seasonal: {
        title: "SEASONAL OPERATIONS",
        body: 'Company holiday parties, Halloween takeovers with extended horror cuts, and our New Year "Final Countdown" runs where every mission ends at midnight. Seasonal ops book out 6–8 weeks ahead — move early.',
        price: "CUSTOM QUOTES · BOTH OFFICES BOOKABLE EXCLUSIVELY FROM €1,900 / EVENING",
        imageAlt: "A seasonal party setup in the field office",
      },
    },
    form: {
      dialogLabel: "Request a quote",
      /** "QUOTE REQUEST · OP-CORP" */
      eyebrow: "QUOTE REQUEST · {topic}",
      heading: "TELL US ABOUT YOUR UNIT",
      close: "Close",
      date: "Preferred date",
      size: "Group size",
      budget: "Budget (approx.)",
      budgetUnsure: "Not sure yet",
      budgetU500: "Under €500",
      budget500: "€500 – €1,000",
      budget1000: "€1,000 – €2,500",
      budget2500: "€2,500+",
      email: "Work email",
      emailPlaceholder: "you@company.com",
      notes: "Anything else?",
      notesPlaceholder:
        "Occasion, catering, mixed fear tolerance, accessibility needs…",
      submit: "Send request — we reply within one working day",
      error: "Add a valid work email and a group size between 8 and 120.",
      sentHeading: "REQUEST RECEIVED",
      /** "{email}" falls back to a generic phrase when none was given. */
      sentBody:
        "Our operations team replies within one working day with a tailored plan and quote. Check {email} — and your spam folder, we sound suspicious.",
      sentFallbackEmail: "your inbox",
    },
  },

  vouchers: {
    eyebrow: "GIFT VOUCHERS",
    heading: "RECRUIT SOMEONE YOU LOVE",
    intro:
      "A sealed mission dossier, delivered by email in minutes or as a printable file. Valid 3 years, redeemable on any mission at either field office.",
    tiersLabel: "Voucher tiers",
    tiers: {
      duo: {
        name: "DUO DOSSIER",
        desc: "One mission for two agents. Any room, any office — the classic first assignment.",
      },
      squad: {
        name: "SQUAD DOSSIER",
        desc: "A four-agent operation. Enough hands for the big rooms, cheaper per head.",
      },
      open: {
        name: "OPEN BUDGET",
        desc: "A value voucher from €50 to €200. They spend it on missions, upgrades or the lounge.",
        priceLabel: "You choose",
      },
    },
    personalizeLabel: "Personalize your voucher",
    personalizeHeading: "PERSONALIZE THE DOSSIER",
    amount: "Amount",
    recipientName: "Recipient's name",
    recipientPlaceholder: "Agent-to-be",
    yourMessage: "Your message",
    /** "(84 characters left)" */
    charactersLeft: "({n} characters left)",
    messagePlaceholder: "Your first mission, should you choose to accept it…",
    delivery: "Delivery",
    deliveryLabel: "Delivery method",
    emailTitle: "Instant email",
    emailDesc:
      "Sealed dossier in their inbox within minutes — or scheduled for a date you pick.",
    pdfTitle: "Printable PDF",
    pdfDesc: "A5 case-file design, ready to fold into an envelope. You print, you hand over.",
    /** "Buy this voucher — €84" */
    buy: "Buy this voucher — {price}",
    previewLabel: "Voucher preview",
    /** "LIVE PREVIEW · EMAIL DELIVERY" */
    previewEyebrow: "LIVE PREVIEW · {delivery}",
    deliveryEmail: "EMAIL DELIVERY",
    deliveryPdf: "PRINTABLE PDF",
    topSecret: "TOP SECRET",
    /** "MISSION VOUCHER · DUO DOSSIER" */
    previewTier: "MISSION VOUCHER · {tier}",
    previewNameFallback: "AGENT [NAME]",
    previewMessageFallback:
      "Your first mission, should you choose to accept it, awaits at an unmarked door in Düsseldorf.",
    redemptionEyebrow: "HOW REDEMPTION WORKS",
    redemption1: "They pick any mission and timeslot at the booking console.",
    redemption1LinkText: "the booking console",
    redemption2:
      "They enter the voucher code at step 4 — the value comes off the total instantly.",
    redemption3:
      "Leftover balance stays on the code for next time. Valid 3 years from purchase.",
  },

  missionPage: {
    breadcrumbLabel: "Breadcrumb",
    breadcrumbHome: "HOME",
    breadcrumbFiles: "CASE FILES",
    galleryLabel: "Mission gallery",
    /** "EVIDENCE A-01 VAULT" */
    evidence: "EVIDENCE {label}",
    showShot: "Show {label}",
    shotVault: "A-01 VAULT",
    shotCorridor: "A-02 CORRIDOR",
    shotOffice: "A-03 OFFICE",
    shotTeam: "A-04 TEAM",
    /** "4.9 · 612 debriefs" */
    ratingSummary: "{rating} · {count} debriefs",
    ratingAria: "{rating} out of 5 stars",
    /** "Book this mission — from €28" */
    bookFrom: "Book this mission — from €{price}",
    giftVoucher: "Gift as a voucher",
    agents: "AGENTS",
    duration: "DURATION",
    durationUnit: "MIN",
    minAge: "MIN AGE",
    fearLevel: "FEAR LEVEL",
    difficulty: "DIFFICULTY",
    /** "3.5 / 5" */
    difficultyValue: "{value} / 5",
    languages: "LANGUAGES",
    accessibilityDefault:
      "Accessibility notes for this mission are available on request — call your field office and we will walk you through it in advance.",
    briefingLabel: "Mission briefing",
    briefingEyebrow: "MISSION BRIEFING",
    stillsEyebrow: "SURVEILLANCE STILLS",
    stillAlt: "Set photograph from the mission",
    /** "RECENT DEBRIEFS · CD-01" */
    recentDebriefs: "RECENT DEBRIEFS · {code}",
    relatedLabel: "Related missions",
    relatedEyebrow: "RELATED CASE FILES",
    /** "2–5 AGENTS · 75 MIN · MEDIENHAFEN" */
    relatedMeta: "{players} AGENTS · {duration} MIN · {office}",
    /** "From €28/agent" */
    stickyFrom: "From €{price}/agent",
    stickyCta: "Check availability",
    comingSoonNote:
      "This case file is still classified. Booking opens when the mission is declassified.",
    detail: {
      "CD-01": {
        heading: "SIXTY MINUTES OF DARKNESS",
        synopsis:
          "At 23:47 tonight, the Rheinbank private vault switches to its backup generator for exactly sixty minutes. Our client's asset — a ledger that could end three careers and start one war — sits in deposit box 7. You are the crew. The blackout is your window. When the lights come back, you were never there.",
        briefing1:
          "You enter through the service corridor as the generator kicks in. From there it's you against the bank's dead-man systems: a pressure-coded floor, a rotary lock nobody has picked in forty years, and a security office that was supposed to be empty. Blackout is our most-booked mission — heist pacing, zero jump scares, and a finale involving a two-tonne vault door that agents talk about for weeks.",
        briefing2:
          "Built for mixed teams: parallel puzzle tracks mean nobody stands around watching. First-timers escape about half the time. Veterans chase the office record — 41:12, set by a crew of accountants.",
        accessibility:
          "Fully step-free. One crawl-through has an alternative route; strobe effects can be disabled on request at briefing. Hearing-impaired agents receive all audio intel in print.",
        review1:
          "“The vault door reveal got an actual gasp out of all six of us. Puzzles are fair — hard, but never random.”",
        review1By: "AGENT T. · JUL 2026",
        review2:
          "“Did it as a duo — intense but doable. Game master hints were perfectly timed, never patronising.”",
        review2By: "AGENT R. · JUN 2026",
      },
    },
  },
} as const;
