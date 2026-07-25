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
} as const;
