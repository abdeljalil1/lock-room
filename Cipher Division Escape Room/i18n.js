/* Cipher Division — site-wide language layer (EN default, DE + FR translations).
   English renders first (no paint delay); strings are swapped only when DE/FR is active. */
(function () {
  var DE = {
    // ---- global / header / footer ----
    "DÜSSELDORF FIELD OFFICE": "FELDBÜRO DÜSSELDORF",
    "Premium escape missions in Düsseldorf. Two field offices, seven active operations. Recruiting agents daily.": "Premium-Escape-Missionen in Düsseldorf. Zwei Feldbüros, sieben aktive Operationen. Wir rekrutieren täglich neue Agenten.",
    "FIELD OFFICE A": "FELDBÜRO A", "FIELD OFFICE B": "FELDBÜRO B",
    "Altstadt HQ": "Altstadt HQ", "Medienhafen Bureau": "Medienhafen Büro",
    "View on map →": "Auf der Karte ansehen →",
    "INTEL BRIEFINGS": "GEHEIMDIENST-BRIEFINGS",
    "New missions, seasonal operations and agent-only offers. One email a month, no noise.": "Neue Missionen, saisonale Operationen und Angebote nur für Agenten. Eine E-Mail pro Monat, kein Spam.",
    "Cleared. Your first briefing arrives within the week.": "Freigegeben. Ihr erstes Briefing kommt noch diese Woche.",
    "Enlist": "Anmelden",
    "Imprint": "Impressum", "Privacy": "Datenschutz", "Terms": "AGB",
    "FIELD OFFICE ACCESS": "ZUGANG FELDBÜRO",
    "Details": "Details", "Decline": "Ablehnen", "Accept": "Akzeptieren",
    "We use cookies for booking analytics only — no ad tracking.": "Wir verwenden Cookies ausschließlich für Buchungsanalysen — kein Werbe-Tracking.",

    // ---- home hero / trust ----
    "RECRUITMENT ACTIVE · CLEARANCE NOT REQUIRED": "REKRUTIERUNG AKTIV · KEINE FREIGABE ERFORDERLICH",
    "Sixty minutes. One locked room. A story that treats you like the operative you always suspected you were. Seven live missions across two Düsseldorf field offices.": "Sechzig Minuten. Ein verschlossener Raum. Eine Geschichte, die Sie wie den Agenten behandelt, der Sie immer schon sein wollten. Sieben Live-Missionen in zwei Düsseldorfer Feldbüros.",
    "Book a mission": "Mission buchen", "Watch the trailer": "Trailer ansehen",
    "CHOOSE YOUR FIELD OFFICE": "WÄHLEN SIE IHR FELDBÜRO",
    "Altstadt": "Altstadt", "Medienhafen": "Medienhafen",
    "FIELD FOOTAGE · CD/TRAILER/2026": "FELDAUFNAHMEN · CD/TRAILER/2026",
    "Google · 2,347 reviews": "Google · 2.347 Bewertungen",
    "Travelers' Choice 2025": "Travelers' Choice 2025",
    "TERA Award": "TERA Award", "Best Immersion, Germany 2025": "Beste Immersion, Deutschland 2025",
    "40,000+ agents": "40.000+ Agenten", "recruited since 2019": "rekrutiert seit 2019",

    // ---- home: agency ----
    "FILE 00 · THE AGENCY": "AKTE 00 · DIE AGENTUR",
    "AN AGENCY THAT DOESN'T EXIST, RECRUITING PEOPLE WHO WERE NEVER HERE": "EINE AGENTUR, DIE NICHT EXISTIERT, REKRUTIERT MENSCHEN, DIE NIEMALS HIER WAREN",
    "Cipher Division operates from two unmarked addresses in Düsseldorf. Behind each door: a fully built world — sets designed by film scenographers, puzzles engineered by a former intelligence analyst, and a game master watching your every move. You get sixty to ninety minutes. The clock does not negotiate.": "Cipher Division operiert von zwei unmarkierten Adressen in Düsseldorf. Hinter jeder Tür: eine vollständig gebaute Welt — Kulissen von Filmszenografen, Rätsel entwickelt von einem früheren Geheimdienstanalysten und ein Spielleiter, der jede Ihrer Bewegungen verfolgt. Sie haben sechzig bis neunzig Minuten. Die Uhr verhandelt nicht.",
    "Browse the case files ↓": "Fallakten durchsuchen ↓",
    "MISSIONS RUN": "MISSIONEN DURCHGEFÜHRT", "AGENTS RECRUITED": "AGENTEN REKRUTIERT", "ESCAPE RATE": "ERFOLGSQUOTE",

    // ---- home: how it works ----
    "STANDARD OPERATING PROCEDURE": "STANDARDVERFAHREN",
    "THREE STEPS TO DEPLOYMENT": "DREI SCHRITTE BIS ZUM EINSATZ",
    "ASSEMBLE YOUR TEAM": "STELLEN SIE IHR TEAM ZUSAMMEN",
    "2 to 7 agents per mission. Friends, family, colleagues — anyone over the minimum age listed on the case file.": "2 bis 7 Agenten pro Mission. Freunde, Familie, Kollegen — alle über dem in der Fallakte genannten Mindestalter.",
    "Larger group? Up to four missions can run in parallel across both offices — 28 agents at once, same start time. See Events & Groups for anything bigger.": "Größere Gruppe? Bis zu vier Missionen laufen parallel in beiden Büros — 28 Agenten gleichzeitig, selbe Startzeit. Für alles Größere siehe Events & Gruppen.",
    "PICK DATE & MISSION": "DATUM & MISSION WÄHLEN",
    "Live availability, instant confirmation. Pay online or reserve with a card — you only pay the full amount 72 hours before deployment.": "Live-Verfügbarkeit, sofortige Bestätigung. Online zahlen oder mit Karte reservieren — den Gesamtbetrag zahlen Sie erst 72 Stunden vor dem Einsatz.",
    "Pricing scales with team size: from €28/agent in teams of 6–7 up to €42/agent as a duo. The exact matrix is shown before you pay — no fees added at checkout.": "Der Preis richtet sich nach der Teamgröße: ab 28 €/Agent in Teams von 6–7 bis 42 €/Agent als Duo. Die genaue Matrix sehen Sie vor der Zahlung — keine Zusatzgebühren an der Kasse.",
    "REPORT & PLAY": "ANTRETEN & SPIELEN",
    "Arrive 15 minutes early for your briefing. Then the door locks, the timer starts, and the story stops being fiction.": "Kommen Sie 15 Minuten früher zum Briefing. Dann schließt die Tür, die Uhr läuft und die Geschichte hört auf, Fiktion zu sein.",
    "A game master follows your mission on camera and feeds you intel only if you ask. No phones, no prior knowledge needed — everything you need is in the room.": "Ein Spielleiter verfolgt Ihre Mission per Kamera und gibt Hinweise nur auf Anfrage. Keine Handys, kein Vorwissen nötig — alles, was Sie brauchen, ist im Raum.",
    "+ More info": "+ Mehr Infos", "+ Pricing explained": "+ Preise erklärt", "− Less": "− Weniger",

    // ---- home: rooms ----
    "ACTIVE CASE FILES": "AKTIVE FALLAKTEN", "CHOOSE YOUR MISSION": "WÄHLEN SIE IHRE MISSION",
    "All offices": "Alle Büros",
    "AGENTS": "AGENTEN", "DURATION": "DAUER", "FEAR LEVEL": "ANGSTSTUFE", "ADVENTURE": "ABENTEUER", "HORROR": "HORROR", "COMING SOON": "DEMNÄCHST", "CLASSIFIED": "GEHEIM",
    "View mission": "Mission ansehen", "Book this mission": "Diese Mission buchen",
    "Cut the power. Crack the vault. Vanish before the grid comes back online.": "Strom kappen. Tresor öffnen. Verschwinden, bevor das Netz zurückkommt.",
    "A dead drop went wrong. The package is still somewhere in Room 402.": "Ein toter Briefkasten ging schief. Das Paket liegt noch irgendwo in Zimmer 402.",
    "Seven doors under the Rhine. One combination nobody wrote down.": "Sieben Türen unter dem Rhein. Eine Kombination, die niemand notiert hat.",
    "A listening station stopped answering. You are the ones they send in.": "Eine Abhörstation antwortet nicht mehr. Sie sind diejenigen, die man hineinschickt.",
    "Patient 23 never existed. So who keeps signing the logbook?": "Patient 23 hat nie existiert. Wer unterschreibt dann immer wieder das Logbuch?",
    "He kept a file on everyone in this city. Yours is already open.": "Er führte eine Akte über jeden in dieser Stadt. Ihre ist bereits offen.",
    "The broadcast ended in 1987. Last night it started again.": "Die Übertragung endete 1987. Letzte Nacht begann sie erneut.",

    // ---- home: testimonials / faq / cta ----
    "DEBRIEF TRANSCRIPTS": "DEBRIEFING-PROTOKOLLE",
    "\"WE'VE DONE THIRTY ROOMS ACROSS EUROPE. NOTHING TOUCHES THE SET DESIGN IN ASYLUM PROTOCOL.\"": "„WIR HABEN DREISSIG RÄUME IN EUROPA GESPIELT. NICHTS KOMMT AN DAS BÜHNENBILD VON ASYLUM PROTOCOL HERAN.“",
    "\"OUR TEAM OF SIX STILL TALKS ABOUT THE VAULT DOOR MOMENT. BEST OFFSITE WE'VE EVER RUN.\"": "„UNSER SECHSERTEAM SPRICHT NOCH IMMER VOM MOMENT AN DER TRESORTÜR. DAS BESTE OFFSITE, DAS WIR JE HATTEN.“",
    "\"ESCAPED SIGNAL LOST WITH 40 SECONDS LEFT. MY HANDS WERE SHAKING. BOOKING THE NEXT ONE.\"": "„SIGNAL LOST MIT 40 SEKUNDEN RESTZEIT GESCHAFFT. MEINE HÄNDE ZITTERTEN. DIE NÄCHSTE IST GEBUCHT.“",
    "INTELLIGENCE BRIEFING": "GEHEIMDIENST-BRIEFING", "QUESTIONS, ANSWERED": "FRAGEN, BEANTWORTET",
    "BOOKING": "BUCHUNG", "SAFETY": "SICHERHEIT", "PRICING": "PREISE", "ACCESSIBILITY": "BARRIEREFREIHEIT",
    "How far ahead should I book?": "Wie früh sollte ich buchen?",
    "Weekday slots are usually open 1–2 days out. Friday and Saturday evenings sell out about a week ahead. Book online anytime — the calendar shows live availability.": "Termine unter der Woche sind meist 1–2 Tage vorher frei. Freitag- und Samstagabende sind etwa eine Woche im Voraus ausgebucht. Buchen Sie jederzeit online — der Kalender zeigt die Live-Verfügbarkeit.",
    "Can I reschedule or cancel?": "Kann ich umbuchen oder stornieren?",
    "Standard bookings can be rescheduled up to 72 hours before your slot, free of charge. Flex Rate bookings (+€3/agent) can be moved as often as you like up to 72h before. Inside 72 hours, contact us — we convert unavoidable cancellations into a voucher.": "Standardbuchungen können bis 72 Stunden vor dem Termin kostenlos umgebucht werden. Flex-Tarif-Buchungen (+3 €/Agent) lassen sich bis 72 Stunden vorher beliebig oft verschieben. Innerhalb von 72 Stunden kontaktieren Sie uns — unvermeidbare Stornierungen wandeln wir in einen Gutschein um.",
    "Do I need to pay online?": "Muss ich online bezahlen?",
    "You can pay the full amount online, or reserve with a card and pay at the field office. Groups of 6+ pay online to hold the slot.": "Sie können den Gesamtbetrag online zahlen oder mit Karte reservieren und im Feldbüro bezahlen. Gruppen ab 6 Personen zahlen online, um den Termin zu sichern.",
    "Are the rooms actually locked?": "Sind die Räume wirklich verschlossen?",
    "No. Every room has an emergency exit that opens from the inside at all times, and a game master watches your mission from the first second to the last.": "Nein. Jeder Raum hat einen Notausgang, der sich jederzeit von innen öffnen lässt, und ein Spielleiter beobachtet Ihre Mission von der ersten bis zur letzten Sekunde.",
    "How scary are the horror missions?": "Wie gruselig sind die Horror-Missionen?",
    "Check the fear dial on each case file. Level 4–5 missions use live actors, darkness and sudden sound. Nobody touches you without the consent option you choose at briefing, and you can pause any mission with a single word.": "Achten Sie auf die Angstanzeige jeder Fallakte. Missionen der Stufe 4–5 setzen Live-Schauspieler, Dunkelheit und plötzliche Geräusche ein. Niemand berührt Sie ohne die im Briefing gewählte Einwilligung, und Sie können jede Mission mit einem einzigen Wort pausieren.",
    "Is there a minimum age?": "Gibt es ein Mindestalter?",
    "Adventure missions: 10+ (under 16 with an adult in the room). Horror missions: 16+, no exceptions — ID may be checked.": "Abenteuer-Missionen: ab 10 Jahren (unter 16 nur mit einer erwachsenen Person im Raum). Horror-Missionen: ab 16 Jahren, ohne Ausnahme — Ausweiskontrolle möglich.",
    "What does a mission cost?": "Was kostet eine Mission?",
    "From €28 per agent in teams of 6–7, up to €42 per agent as a duo. The full matrix is displayed in step 3 of booking, before any payment.": "Ab 28 € pro Agent in Teams von 6–7, bis 42 € pro Agent als Duo. Die vollständige Matrix erscheint in Schritt 3 der Buchung, vor jeder Zahlung.",
    "Do you offer student or group discounts?": "Gibt es Studenten- oder Gruppenrabatte?",
    "Students play Sunday–Thursday for a flat €25/agent with valid ID. Corporate and groups of 12+ get custom rates — see Events & Groups.": "Studierende spielen Sonntag–Donnerstag pauschal für 25 €/Agent mit gültigem Ausweis. Firmen und Gruppen ab 12 Personen erhalten individuelle Preise — siehe Events & Gruppen.",
    "Are the missions wheelchair accessible?": "Sind die Missionen barrierefrei?",
    "Operation Blackout, The Midnight Courier and Vault Sieben are fully step-free. Each case file lists detailed accessibility notes; call us and we will walk you through any mission in advance.": "Operation Blackout, The Midnight Courier und Vault Sieben sind vollständig stufenlos. Jede Fallakte enthält detaillierte Hinweise zur Barrierefreiheit; rufen Sie uns an und wir gehen jede Mission vorab mit Ihnen durch.",
    "Which languages can we play in?": "In welchen Sprachen können wir spielen?",
    "Every mission runs in English, German and French. Choose your briefing language during booking — in-room text is bilingual EN/DE with FR audio support.": "Jede Mission läuft auf Englisch, Deutsch und Französisch. Wählen Sie Ihre Briefing-Sprache bei der Buchung — Texte im Raum sind zweisprachig EN/DE mit französischer Audio-Unterstützung.",
    "THE CLOCK IS ALREADY RUNNING": "DIE UHR LÄUFT BEREITS",
    "Missions from €28 per agent. Weekend slots clear fast — Friday and Saturday evenings sell out roughly a week ahead.": "Missionen ab 28 € pro Agent. Wochenendtermine sind schnell weg — Freitag- und Samstagabende etwa eine Woche im Voraus ausgebucht.",

    // ---- booking ----
    "BOOKING CONSOLE": "BUCHUNGSKONSOLE", "RESERVE YOUR MISSION": "RESERVIEREN SIE IHRE MISSION",
    "SLOT HELD FOR": "TERMIN RESERVIERT FÜR",
    "Mission": "Mission", "Date & time": "Datum & Zeit", "Team & rate": "Team & Tarif", "Details": "Angaben", "Payment": "Zahlung", "Confirmed": "Bestätigt",
    "1 · CHOOSE OFFICE & MISSION": "1 · BÜRO & MISSION WÄHLEN",
    "2 · PICK DATE & TIME": "2 · DATUM & ZEIT WÄHLEN",
    "3 · TEAM SIZE & RATE": "3 · TEAMGRÖSSE & TARIF",
    "4 · LEAD AGENT DETAILS": "4 · ANGABEN ZUM LEITENDEN AGENTEN",
    "5 · PAYMENT": "5 · ZAHLUNG",
    "Both offices": "Beide Büros", "All categories": "Alle Kategorien", "Adventure": "Abenteuer",
    "ASSIGNED": "ZUGEWIESEN", "FEAR": "ANGST", "from": "ab",
    "ASSIGNED MISSION": "ZUGEWIESENE MISSION", "Change": "Ändern",
    "Available": "Verfügbar", "Few slots left": "Wenige Termine frei", "Fully booked": "Ausgebucht", "Past / outside booking window": "Vergangen / außerhalb des Buchungsfensters",
    "SELECT A DAY ABOVE": "WÄHLEN SIE OBEN EINEN TAG",
    "NO SLOTS THIS DAY — ROOM UNDER MAINTENANCE": "KEINE TERMINE AN DIESEM TAG — RAUM IN WARTUNG",
    "OPEN": "FREI", "BOOKED": "BELEGT", "LAST SLOT": "LETZTER TERMIN",
    "How many agents?": "Wie viele Agenten?",
    "per agent": "pro Agent", "Team total": "Team-Gesamtpreis",
    "Standard rate": "Standardtarif", "One free reschedule up to 72h before your slot.": "Eine kostenlose Umbuchung bis 72 Stunden vor dem Termin.",
    "included": "inklusive", "Flex rate": "Flex-Tarif", "RECOMMENDED": "EMPFOHLEN",
    "Unlimited reschedules up to 72h before. Full refund to voucher anytime.": "Unbegrenzte Umbuchungen bis 72 Stunden vorher. Jederzeit vollständige Erstattung als Gutschein.",
    "+ €3 per agent": "+ 3 € pro Agent",
    "ⓘ Compare the two rates": "ⓘ Die beiden Tarife vergleichen", "− Hide rate comparison": "− Tarifvergleich ausblenden",
    "STANDARD": "STANDARD", "FLEX": "FLEX",
    "Reschedule (up to 72h before)": "Umbuchung (bis 72 Std. vorher)", "1× free": "1× kostenlos", "Unlimited": "Unbegrenzt",
    "Cancel to voucher": "Storno als Gutschein", "Anytime": "Jederzeit",
    "Change team size later": "Teamgröße später ändern", "Up to 72h": "Bis 72 Std.", "Up to 3h": "Bis 3 Std.",
    "Full name": "Vollständiger Name", "Email": "E-Mail", "Phone": "Telefon", "(for day-of contact only)": "(nur für den Spieltag)",
    "Enter the lead agent's name — it goes on the mission ticket.": "Geben Sie den Namen des leitenden Agenten ein — er erscheint auf dem Missionsticket.",
    "That email looks incomplete — we send your ticket and QR code here.": "Diese E-Mail sieht unvollständig aus — hierhin senden wir Ticket und QR-Code.",
    "Team callsign": "Team-Rufname", "(printed on your ticket)": "(wird auf Ihr Ticket gedruckt)",
    "Voucher or agent code": "Gutschein- oder Agentencode", "Apply voucher": "Gutschein einlösen",
    "That code isn't in our system. Check the spelling on your voucher — codes are 7 characters, no spaces.": "Dieser Code ist nicht in unserem System. Prüfen Sie die Schreibweise auf Ihrem Gutschein — Codes haben 7 Zeichen, keine Leerzeichen.",
    "We need this consent to process the booking — tick the box to continue.": "Wir benötigen diese Einwilligung, um die Buchung zu verarbeiten — bitte ankreuzen, um fortzufahren.",
    "Credit / debit card": "Kredit- / Debitkarte", "Instant confirmation": "Sofortige Bestätigung",
    "Pay with your account": "Mit Ihrem Konto zahlen", "German bank transfer": "Deutsche Banküberweisung",
    "Card number": "Kartennummer", "Expiry": "Gültig bis",
    "🔒 256-bit encrypted checkout": "🔒 256-Bit-verschlüsselte Kasse",
    "✓ Free reschedule up to 72h": "✓ Kostenlose Umbuchung bis 72 Std.",
    "✓ Instant email confirmation": "✓ Sofortige E-Mail-Bestätigung",
    "FINAL CHECK": "LETZTE PRÜFUNG", "TOTAL": "GESAMT",
    "MISSION MANIFEST": "MISSIONSMANIFEST", "Field office": "Feldbüro", "When": "Wann", "Team": "Team", "Rate": "Tarif",
    "Total": "Gesamt", "VAT included. No booking fees.": "Inkl. MwSt. Keine Buchungsgebühren.",
    "Standard": "Standard", "Flex": "Flex", "agents": "Agenten", "Not selected": "Nicht gewählt",
    "← Back": "← Zurück",
    "Continue to date & time →": "Weiter zu Datum & Zeit →", "Continue to team size →": "Weiter zur Teamgröße →",
    "Continue to details →": "Weiter zu den Angaben →", "Continue to payment →": "Weiter zur Zahlung →",
    "SELECT A MISSION TO PROCEED": "WÄHLEN SIE EINE MISSION, UM FORTZUFAHREN",
    "PICK A DAY & TIMESLOT": "WÄHLEN SIE TAG & UHRZEIT", "COMPLETE THE REQUIRED FIELDS": "FÜLLEN SIE DIE PFLICHTFELDER AUS",
    "NAME": "NAME", "EMAIL": "E-MAIL", "PHONE · OPT": "TELEFON · OPT", "CONSENT": "EINWILLIGUNG",
    "PHASE 01 · ASSIGNMENT": "PHASE 01 · ZUTEILUNG", "PHASE 02 · MISSION WINDOW": "PHASE 02 · MISSIONSFENSTER",
    "PHASE 03 · SQUAD": "PHASE 03 · EINHEIT", "PHASE 04 · IDENTITY": "PHASE 04 · IDENTITÄT",
    "PHASE 05 · FUNDING": "PHASE 05 · FINANZIERUNG", "PHASE 06 · DEPLOYED": "PHASE 06 · IM EINSATZ",
    "+ Add to calendar": "+ Zum Kalender hinzufügen", "Share with your team": "Mit Ihrem Team teilen", "Resend ticket email": "Ticket-E-Mail erneut senden",
    "PRE-MISSION CHECKLIST": "CHECKLISTE VOR DER MISSION",
    "Bring this QR code (on your phone is fine) and one ID for the lead agent": "Bringen Sie diesen QR-Code (Handy genügt) und einen Ausweis des leitenden Agenten mit",
    "Closed shoes recommended; lockers provided for bags and phones": "Geschlossene Schuhe empfohlen; Schließfächer für Taschen und Handys vorhanden",
    "Running late? Call the field office — we can usually shift you to the next slot": "Verspätung? Rufen Sie das Feldbüro an — meist können wir Sie auf den nächsten Termin verschieben",
    "← Back to headquarters": "← Zurück zum Hauptquartier",
    "YOUR AGENT NUMBER": "IHRE AGENTENNUMMER", "Recruited to the Division today": "Heute in die Division aufgenommen",
    "ROOM RECORD": "RAUMREKORD", "Beat it and your callsign goes on the wall": "Schlagen Sie ihn und Ihr Rufname kommt an die Wand",
    "of first-time squads make it out": "der Erstteams schaffen es hinaus",
    "YOUR SLOT HOLD EXPIRED": "IHRE TERMINRESERVIERUNG IST ABGELAUFEN", "HOLD RELEASED": "RESERVIERUNG FREIGEGEBEN",
    "We held your timeslot for 15 minutes, then released it for other teams. Your mission, team size and details are saved — just pick a time again.": "Wir haben Ihren Termin 15 Minuten reserviert und dann für andere Teams freigegeben. Mission, Teamgröße und Angaben sind gespeichert — wählen Sie einfach erneut eine Zeit.",
    "Pick a new time": "Neue Zeit wählen",
    "Nothing was charged. Your details and team are saved — pick a new time and you'll come straight back here.": "Es wurde nichts abgebucht. Ihre Angaben und Ihr Team sind gespeichert — wählen Sie eine neue Zeit und Sie landen direkt wieder hier.",

    // ---- mission page ----
    "HOME": "START", "CASE FILES": "FALLAKTEN",
    "Gift as a voucher": "Als Gutschein verschenken",
    "MIN AGE": "MINDESTALTER", "DIFFICULTY": "SCHWIERIGKEIT", "LANGUAGES": "SPRACHEN",
    "MISSION BRIEFING": "MISSIONS-BRIEFING", "SIXTY MINUTES OF DARKNESS": "SECHZIG MINUTEN DUNKELHEIT",
    "SURVEILLANCE STILLS": "ÜBERWACHUNGSBILDER", "RELATED CASE FILES": "VERWANDTE FALLAKTEN",
    "Check availability": "Verfügbarkeit prüfen",
    "Fully step-free. One crawl-through has an alternative route; strobe effects can be disabled on request at briefing. Hearing-impaired agents receive all audio intel in print.": "Vollständig stufenlos. Für einen Krabbeldurchgang gibt es eine Alternativroute; Stroboskopeffekte können im Briefing auf Wunsch abgeschaltet werden. Hörgeschädigte Agenten erhalten alle Audio-Hinweise schriftlich.",

    // ---- vouchers ----
    "GIFT VOUCHERS": "GESCHENKGUTSCHEINE", "RECRUIT SOMEONE YOU LOVE": "REKRUTIEREN SIE JEMANDEN, DEN SIE LIEBEN",
    "A sealed mission dossier, delivered by email in minutes or as a printable file. Valid 3 years, redeemable on any mission at either field office.": "Ein versiegeltes Missionsdossier, in Minuten per E-Mail oder als druckbare Datei. 3 Jahre gültig, einlösbar für jede Mission in beiden Feldbüros.",
    "DUO DOSSIER": "DUO-DOSSIER", "SQUAD DOSSIER": "TEAM-DOSSIER", "OPEN BUDGET": "FREIER BETRAG",
    "You choose": "Sie entscheiden",
    "One mission for two agents. Any room, any office — the classic first assignment.": "Eine Mission für zwei Agenten. Jeder Raum, jedes Büro — der klassische erste Auftrag.",
    "A four-agent operation. Enough hands for the big rooms, cheaper per head.": "Eine Operation für vier Agenten. Genug Hände für die großen Räume, günstiger pro Kopf.",
    "A value voucher from €50 to €200. They spend it on missions, upgrades or the lounge.": "Ein Wertgutschein von 50 € bis 200 €. Einlösbar für Missionen, Upgrades oder die Lounge.",
    "PERSONALIZE THE DOSSIER": "DAS DOSSIER PERSONALISIEREN", "Amount": "Betrag",
    "Recipient's name": "Name des Empfängers", "Your message": "Ihre Nachricht", "characters left": "Zeichen übrig",
    "Delivery": "Zustellung", "Instant email": "Sofort per E-Mail",
    "Sealed dossier in their inbox within minutes — or scheduled for a date you pick.": "Versiegeltes Dossier innerhalb von Minuten im Postfach — oder terminiert auf ein Datum Ihrer Wahl.",
    "Printable PDF": "Druckbares PDF",
    "A5 case-file design, ready to fold into an envelope. You print, you hand over.": "A5-Fallakten-Design, faltbereit für einen Umschlag. Sie drucken, Sie überreichen.",
    "EMAIL DELIVERY": "ZUSTELLUNG PER E-MAIL", "LIVE PREVIEW": "LIVE-VORSCHAU",
    "TOP SECRET": "STRENG GEHEIM", "MISSION VOUCHER": "MISSIONSGUTSCHEIN",
    "Your first mission, should you choose to accept it, awaits at an unmarked door in Düsseldorf.": "Ihre erste Mission, sollten Sie sie annehmen, wartet hinter einer unmarkierten Tür in Düsseldorf.",
    "HOW REDEMPTION WORKS": "SO FUNKTIONIERT DIE EINLÖSUNG",
    "They enter the voucher code at step 4 — the value comes off the total instantly.": "Der Gutscheincode wird in Schritt 4 eingegeben — der Wert wird sofort vom Gesamtbetrag abgezogen.",
    "Leftover balance stays on the code for next time. Valid 3 years from purchase.": "Ein Restguthaben bleibt für das nächste Mal auf dem Code. 3 Jahre ab Kauf gültig.",

    // ---- events ----
    "GROUP OPERATIONS": "GRUPPEN-OPERATIONEN", "DEPLOY YOUR WHOLE UNIT": "SETZEN SIE IHRE GANZE EINHEIT EIN",
    "Up to four missions run in parallel across our two field offices — 28 agents at the same start time, with the lounge reserved for your debrief. Larger units rotate in waves.": "Bis zu vier Missionen laufen parallel in unseren zwei Feldbüros — 28 Agenten mit derselben Startzeit, die Lounge ist für Ihr Debriefing reserviert. Größere Einheiten spielen in Wellen.",
    "CORPORATE TEAM EVENTS": "FIRMEN-TEAMEVENTS",
    "BACHELOR & BACHELORETTE OPS": "JUNGGESELLEN-OPERATIONEN",
    "STUDENT DIVISIONS": "STUDENTEN-DIVISIONEN", "SEASONAL OPERATIONS": "SAISONALE OPERATIONEN",
    "Request a quote": "Angebot anfordern", "TELL US ABOUT YOUR UNIT": "ERZÄHLEN SIE UNS VON IHRER EINHEIT",
    "Preferred date": "Wunschtermin", "Group size": "Gruppengröße", "Budget (approx.)": "Budget (ca.)",
    "Not sure yet": "Noch unklar", "Under €500": "Unter 500 €", "Work email": "Geschäftliche E-Mail",
    "Anything else?": "Sonstiges?",
    "Send request — we reply within one working day": "Anfrage senden — Antwort innerhalb eines Werktags",
    "REQUEST RECEIVED": "ANFRAGE ERHALTEN", "Close": "Schließen",

    // ---- locations ----
    "COORDINATES": "KOORDINATEN", "HOURS OF OPERATION": "ÖFFNUNGSZEITEN", "INFILTRATION ROUTES": "ANFAHRTSWEGE",
    "MISSIONS AT THIS OFFICE": "MISSIONEN IN DIESEM BÜRO",
    "Book at Altstadt HQ": "Im Altstadt HQ buchen", "Book at Medienhafen": "Im Medienhafen buchen",
    "THE SAFEHOUSE LOUNGE": "DIE SAFEHOUSE-LOUNGE", "DEBRIEF OVER ALTBIER": "DEBRIEFING BEI EINEM ALTBIER",
    "THE HARBOUR CANTEEN": "DIE HAFENKANTINE", "DEBRIEF ON THE WATER": "DEBRIEFING AM WASSER",
    "Last mission starts 90 minutes before close. Public holidays run Saturday hours.": "Die letzte Mission startet 90 Minuten vor Schließung. An Feiertagen gelten Samstagszeiten.",

    // ---- contact ----
    "SECURE CHANNEL": "SICHERER KANAL", "MAKE CONTACT": "KONTAKT AUFNEHMEN",
    "Booking changes, group plans, lost property, press — one form reaches both field offices. We reply within one working day.": "Buchungsänderungen, Gruppenpläne, Fundsachen, Presse — ein Formular erreicht beide Feldbüros. Wir antworten innerhalb eines Werktags.",
    "ENCRYPTED TRANSMISSION FORM": "VERSCHLÜSSELTES ÜBERTRAGUNGSFORMULAR",
    "Name": "Name", "(optional)": "(optional)", "Message": "Nachricht",
    "Either / not sure": "Egal / unklar", "Transmit message": "Nachricht senden",
    "TRANSMISSION RECEIVED": "ÜBERTRAGUNG ERHALTEN",
    "BEFORE YOU WRITE": "BEVOR SIE SCHREIBEN", "Office details →": "Bürodetails →",
    "Fill in your name, a valid email, a message, and the consent box — then transmit again.": "Geben Sie Namen, eine gültige E-Mail, eine Nachricht und die Einwilligung an — dann erneut senden."
  };

  var FR = {
    "DÜSSELDORF FIELD OFFICE": "BUREAU DE TERRAIN DÜSSELDORF",
    "Premium escape missions in Düsseldorf. Two field offices, seven active operations. Recruiting agents daily.": "Missions d'évasion premium à Düsseldorf. Deux bureaux de terrain, sept opérations actives. Recrutement quotidien.",
    "FIELD OFFICE A": "BUREAU DE TERRAIN A", "FIELD OFFICE B": "BUREAU DE TERRAIN B",
    "View on map →": "Voir sur la carte →",
    "INTEL BRIEFINGS": "BRIEFINGS DE RENSEIGNEMENT",
    "New missions, seasonal operations and agent-only offers. One email a month, no noise.": "Nouvelles missions, opérations saisonnières et offres réservées aux agents. Un e-mail par mois, sans bruit.",
    "Cleared. Your first briefing arrives within the week.": "Autorisé. Votre premier briefing arrive dans la semaine.",
    "Enlist": "S'engager", "Imprint": "Mentions légales", "Privacy": "Confidentialité", "Terms": "Conditions",
    "FIELD OFFICE ACCESS": "ACCÈS BUREAU DE TERRAIN",
    "Decline": "Refuser", "Accept": "Accepter",
    "We use cookies for booking analytics only — no ad tracking.": "Nous utilisons des cookies uniquement pour l'analyse des réservations — aucun suivi publicitaire.",
    "RECRUITMENT ACTIVE · CLEARANCE NOT REQUIRED": "RECRUTEMENT ACTIF · AUCUNE HABILITATION REQUISE",
    "Sixty minutes. One locked room. A story that treats you like the operative you always suspected you were. Seven live missions across two Düsseldorf field offices.": "Soixante minutes. Une pièce verrouillée. Une histoire qui vous traite comme l'agent que vous soupçonniez être. Sept missions en direct dans deux bureaux de terrain à Düsseldorf.",
    "Book a mission": "Réserver une mission", "Watch the trailer": "Voir la bande-annonce",
    "CHOOSE YOUR FIELD OFFICE": "CHOISISSEZ VOTRE BUREAU DE TERRAIN",
    "Google · 2,347 reviews": "Google · 2 347 avis",
    "Best Immersion, Germany 2025": "Meilleure immersion, Allemagne 2025",
    "40,000+ agents": "Plus de 40 000 agents", "recruited since 2019": "recrutés depuis 2019",
    "FILE 00 · THE AGENCY": "DOSSIER 00 · L'AGENCE",
    "AN AGENCY THAT DOESN'T EXIST, RECRUITING PEOPLE WHO WERE NEVER HERE": "UNE AGENCE QUI N'EXISTE PAS, RECRUTANT DES GENS QUI N'ONT JAMAIS ÉTÉ LÀ",
    "Cipher Division operates from two unmarked addresses in Düsseldorf. Behind each door: a fully built world — sets designed by film scenographers, puzzles engineered by a former intelligence analyst, and a game master watching your every move. You get sixty to ninety minutes. The clock does not negotiate.": "Cipher Division opère depuis deux adresses anonymes à Düsseldorf. Derrière chaque porte : un monde entièrement construit — décors conçus par des scénographes de cinéma, énigmes élaborées par un ancien analyste du renseignement, et un maître du jeu qui suit chacun de vos gestes. Vous avez de soixante à quatre-vingt-dix minutes. L'horloge ne négocie pas.",
    "Browse the case files ↓": "Parcourir les dossiers ↓",
    "MISSIONS RUN": "MISSIONS MENÉES", "AGENTS RECRUITED": "AGENTS RECRUTÉS", "ESCAPE RATE": "TAUX D'ÉVASION",
    "STANDARD OPERATING PROCEDURE": "PROCÉDURE OPÉRATIONNELLE STANDARD",
    "THREE STEPS TO DEPLOYMENT": "TROIS ÉTAPES AVANT LE DÉPLOIEMENT",
    "ASSEMBLE YOUR TEAM": "CONSTITUEZ VOTRE ÉQUIPE",
    "2 to 7 agents per mission. Friends, family, colleagues — anyone over the minimum age listed on the case file.": "De 2 à 7 agents par mission. Amis, famille, collègues — toute personne au-dessus de l'âge minimum indiqué sur le dossier.",
    "PICK DATE & MISSION": "CHOISIR DATE & MISSION",
    "REPORT & PLAY": "SE PRÉSENTER & JOUER",
    "+ More info": "+ Plus d'infos", "+ Pricing explained": "+ Tarifs expliqués", "− Less": "− Moins",
    "ACTIVE CASE FILES": "DOSSIERS ACTIFS", "CHOOSE YOUR MISSION": "CHOISISSEZ VOTRE MISSION",
    "All offices": "Tous les bureaux",
    "AGENTS": "AGENTS", "DURATION": "DURÉE", "FEAR LEVEL": "NIVEAU DE PEUR", "ADVENTURE": "AVENTURE", "HORROR": "HORREUR", "COMING SOON": "BIENTÔT", "CLASSIFIED": "CLASSÉ",
    "View mission": "Voir la mission", "Book this mission": "Réserver cette mission",
    "Cut the power. Crack the vault. Vanish before the grid comes back online.": "Coupez le courant. Percez le coffre. Disparaissez avant le retour du réseau.",
    "A dead drop went wrong. The package is still somewhere in Room 402.": "Une boîte aux lettres morte a mal tourné. Le colis est encore quelque part dans la chambre 402.",
    "Seven doors under the Rhine. One combination nobody wrote down.": "Sept portes sous le Rhin. Une combinaison que personne n'a notée.",
    "A listening station stopped answering. You are the ones they send in.": "Une station d'écoute ne répond plus. C'est vous qu'on envoie.",
    "Patient 23 never existed. So who keeps signing the logbook?": "Le patient 23 n'a jamais existé. Alors qui continue de signer le registre ?",
    "He kept a file on everyone in this city. Yours is already open.": "Il tenait un dossier sur chaque habitant de cette ville. Le vôtre est déjà ouvert.",
    "The broadcast ended in 1987. Last night it started again.": "L'émission s'est arrêtée en 1987. La nuit dernière, elle a reprise.",
    "DEBRIEF TRANSCRIPTS": "TRANSCRIPTIONS DE DÉBRIEFING",
    "INTELLIGENCE BRIEFING": "BRIEFING DE RENSEIGNEMENT", "QUESTIONS, ANSWERED": "VOS QUESTIONS, NOS RÉPONSES",
    "BOOKING": "RÉSERVATION", "SAFETY": "SÉCURITÉ", "PRICING": "TARIFS", "ACCESSIBILITY": "ACCESSIBILITÉ",
    "How far ahead should I book?": "Combien de temps à l'avance réserver ?",
    "Can I reschedule or cancel?": "Puis-je reporter ou annuler ?",
    "Do I need to pay online?": "Dois-je payer en ligne ?",
    "Are the rooms actually locked?": "Les salles sont-elles réellement verrouillées ?",
    "How scary are the horror missions?": "Les missions d'horreur font-elles très peur ?",
    "Is there a minimum age?": "Y a-t-il un âge minimum ?",
    "What does a mission cost?": "Combien coûte une mission ?",
    "Do you offer student or group discounts?": "Proposez-vous des tarifs étudiants ou groupes ?",
    "Are the missions wheelchair accessible?": "Les missions sont-elles accessibles en fauteuil roulant ?",
    "Which languages can we play in?": "Dans quelles langues peut-on jouer ?",
    "THE CLOCK IS ALREADY RUNNING": "L'HORLOGE TOURNE DÉJÀ",
    "BOOKING CONSOLE": "CONSOLE DE RÉSERVATION", "RESERVE YOUR MISSION": "RÉSERVEZ VOTRE MISSION",
    "SLOT HELD FOR": "CRÉNEAU RÉSERVÉ PENDANT",
    "Mission": "Mission", "Date & time": "Date & heure", "Team & rate": "Équipe & tarif", "Details": "Coordonnées", "Payment": "Paiement", "Confirmed": "Confirmé",
    "1 · CHOOSE OFFICE & MISSION": "1 · CHOISIR BUREAU & MISSION",
    "2 · PICK DATE & TIME": "2 · CHOISIR DATE & HEURE",
    "3 · TEAM SIZE & RATE": "3 · TAILLE D'ÉQUIPE & TARIF",
    "4 · LEAD AGENT DETAILS": "4 · COORDONNÉES DE L'AGENT PRINCIPAL",
    "5 · PAYMENT": "5 · PAIEMENT",
    "Both offices": "Les deux bureaux", "All categories": "Toutes catégories", "Adventure": "Aventure",
    "ASSIGNED": "ASSIGNÉE", "FEAR": "PEUR", "from": "à partir de",
    "ASSIGNED MISSION": "MISSION ASSIGNÉE", "Change": "Modifier",
    "Available": "Disponible", "Few slots left": "Peu de créneaux", "Fully booked": "Complet", "Past / outside booking window": "Passé / hors période de réservation",
    "SELECT A DAY ABOVE": "CHOISISSEZ UN JOUR CI-DESSUS",
    "OPEN": "LIBRE", "BOOKED": "RÉSERVÉ", "LAST SLOT": "DERNIER CRÉNEAU",
    "How many agents?": "Combien d'agents ?", "per agent": "par agent", "Team total": "Total équipe",
    "Standard rate": "Tarif standard", "included": "inclus", "Flex rate": "Tarif Flex", "RECOMMENDED": "RECOMMANDÉ",
    "+ €3 per agent": "+ 3 € par agent",
    "ⓘ Compare the two rates": "ⓘ Comparer les deux tarifs", "− Hide rate comparison": "− Masquer la comparaison",
    "Full name": "Nom complet", "Email": "E-mail", "Phone": "Téléphone",
    "Team callsign": "Indicatif d'équipe", "(printed on your ticket)": "(imprimé sur votre billet)",
    "Voucher or agent code": "Code cadeau ou code agent", "Apply voucher": "Appliquer le code",
    "Credit / debit card": "Carte bancaire", "Instant confirmation": "Confirmation immédiate",
    "Card number": "Numéro de carte", "Expiry": "Expiration",
    "FINAL CHECK": "VÉRIFICATION FINALE", "TOTAL": "TOTAL",
    "MISSION MANIFEST": "MANIFESTE DE MISSION", "Field office": "Bureau", "When": "Quand", "Team": "Équipe", "Rate": "Tarif",
    "Total": "Total", "VAT included. No booking fees.": "TVA incluse. Aucuns frais de réservation.",
    "agents": "agents", "Not selected": "Non sélectionné", "← Back": "← Retour",
    "Continue to date & time →": "Continuer vers date & heure →", "Continue to team size →": "Continuer vers l'équipe →",
    "Continue to details →": "Continuer vers les coordonnées →", "Continue to payment →": "Continuer vers le paiement →",
    "SELECT A MISSION TO PROCEED": "SÉLECTIONNEZ UNE MISSION POUR CONTINUER",
    "PICK A DAY & TIMESLOT": "CHOISISSEZ UN JOUR ET UN CRÉNEAU", "COMPLETE THE REQUIRED FIELDS": "REMPLISSEZ LES CHAMPS REQUIS",
    "+ Add to calendar": "+ Ajouter au calendrier", "Share with your team": "Partager avec votre équipe", "Resend ticket email": "Renvoyer le billet",
    "PRE-MISSION CHECKLIST": "CHECKLIST AVANT MISSION", "← Back to headquarters": "← Retour au quartier général",
    "YOUR AGENT NUMBER": "VOTRE NUMÉRO D'AGENT", "ROOM RECORD": "RECORD DE LA SALLE",
    "Pick a new time": "Choisir un nouveau créneau",
    "HOME": "ACCUEIL", "CASE FILES": "DOSSIERS",
    "Gift as a voucher": "Offrir en bon cadeau",
    "MIN AGE": "ÂGE MINIMUM", "DIFFICULTY": "DIFFICULTÉ", "LANGUAGES": "LANGUES",
    "MISSION BRIEFING": "BRIEFING DE MISSION", "SIXTY MINUTES OF DARKNESS": "SOIXANTE MINUTES D'OBSCURITÉ",
    "SURVEILLANCE STILLS": "CLICHÉS DE SURVEILLANCE", "RELATED CASE FILES": "DOSSIERS LIÉS",
    "Check availability": "Vérifier les disponibilités",
    "GIFT VOUCHERS": "BONS CADEAUX", "RECRUIT SOMEONE YOU LOVE": "RECRUTEZ QUELQU'UN QUE VOUS AIMEZ",
    "DUO DOSSIER": "DOSSIER DUO", "SQUAD DOSSIER": "DOSSIER ÉQUIPE", "OPEN BUDGET": "MONTANT LIBRE",
    "You choose": "Vous choisissez", "PERSONALIZE THE DOSSIER": "PERSONNALISEZ LE DOSSIER", "Amount": "Montant",
    "Recipient's name": "Nom du destinataire", "Your message": "Votre message", "characters left": "caractères restants",
    "Delivery": "Livraison", "Instant email": "E-mail instantané", "Printable PDF": "PDF imprimable",
    "TOP SECRET": "TOP SECRET", "MISSION VOUCHER": "BON DE MISSION",
    "HOW REDEMPTION WORKS": "COMMENT UTILISER LE BON",
    "GROUP OPERATIONS": "OPÉRATIONS DE GROUPE", "DEPLOY YOUR WHOLE UNIT": "DÉPLOYEZ TOUTE VOTRE UNITÉ",
    "CORPORATE TEAM EVENTS": "ÉVÉNEMENTS D'ENTREPRISE",
    "BACHELOR & BACHELORETTE OPS": "OPÉRATIONS ENTERREMENT DE VIE",
    "STUDENT DIVISIONS": "DIVISIONS ÉTUDIANTES", "SEASONAL OPERATIONS": "OPÉRATIONS SAISONNIÈRES",
    "Request a quote": "Demander un devis", "TELL US ABOUT YOUR UNIT": "PARLEZ-NOUS DE VOTRE UNITÉ",
    "Preferred date": "Date souhaitée", "Group size": "Taille du groupe", "Budget (approx.)": "Budget (env.)",
    "Not sure yet": "Pas encore décidé", "Under €500": "Moins de 500 €", "Work email": "E-mail professionnel",
    "Anything else?": "Autre chose ?", "REQUEST RECEIVED": "DEMANDE REÇUE", "Close": "Fermer",
    "COORDINATES": "COORDONNÉES", "HOURS OF OPERATION": "HORAIRES D'OUVERTURE", "INFILTRATION ROUTES": "ITINÉRAIRES D'INFILTRATION",
    "MISSIONS AT THIS OFFICE": "MISSIONS DANS CE BUREAU",
    "Book at Altstadt HQ": "Réserver à Altstadt HQ", "Book at Medienhafen": "Réserver au Medienhafen",
    "THE SAFEHOUSE LOUNGE": "LE SALON SAFEHOUSE", "DEBRIEF OVER ALTBIER": "DÉBRIEFING AUTOUR D'UNE ALTBIER",
    "THE HARBOUR CANTEEN": "LA CANTINE DU PORT", "DEBRIEF ON THE WATER": "DÉBRIEFING AU BORD DE L'EAU",
    "SECURE CHANNEL": "CANAL SÉCURISÉ", "MAKE CONTACT": "PRENDRE CONTACT",
    "ENCRYPTED TRANSMISSION FORM": "FORMULAIRE DE TRANSMISSION CHIFFRÉ",
    "Name": "Nom", "(optional)": "(facultatif)", "Message": "Message",
    "Either / not sure": "Peu importe", "Transmit message": "Transmettre le message",
    "TRANSMISSION RECEIVED": "TRANSMISSION REÇUE", "BEFORE YOU WRITE": "AVANT D'ÉCRIRE", "Office details →": "Détails du bureau →"
  };

  var MAPS = { DE: DE, FR: FR };
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var applying = false;

  function get() { try { return localStorage.getItem('cd-lang') || 'EN'; } catch (e) { return 'EN'; } }
  function lookup(map, s) {
    var t = s.trim();
    if (!t) return null;
    if (map[t]) return s.replace(t, map[t]);
    return null;
  }
  function walk(root, map) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var p = node.parentNode;
      if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE') return;
      if (p.closest && p.closest('[data-cd-noi18n]')) return;
      var cur = node.nodeValue;
      // Track the source string. If the app rewrote this node itself (live value),
      // re-cache and leave it alone — we never write a cached value back.
      if (node.__cdEn === undefined) node.__cdEn = cur;
      else if (cur !== node.__cdEn && cur !== node.__cdTranslated) node.__cdEn = cur;
      if (!map) { node.__cdTranslated = undefined; return; }
      var hit = lookup(map, node.__cdEn);
      if (hit === null) { node.__cdTranslated = undefined; return; }
      if (cur !== hit) { node.nodeValue = hit; node.__cdTranslated = hit; }
    });
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
    Array.prototype.forEach.call(els, function (el) {
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var key = '__cdEn_' + a;
        if (el[key] === undefined) el[key] = el.getAttribute(a);
        var cur = el.getAttribute(a);
        if (cur !== el[key] && cur !== el['__cdT_' + a]) el[key] = cur;
        var hit = map ? lookup(map, el[key]) : null;
        if (hit === null) { el['__cdT_' + a] = undefined; return; }
        if (cur !== hit) { el.setAttribute(a, hit); el['__cdT_' + a] = hit; }
      });
    });
  }
  function apply() {
    var lang = get();
    applying = true;
    try { walk(document.body, MAPS[lang] || null); document.documentElement.lang = lang.toLowerCase(); }
    finally { setTimeout(function () { applying = false; }, 0); }
  }

  var pending = null;
  function schedule() {
    if (applying) return;
    clearTimeout(pending);
    pending = setTimeout(apply, 40);
  }

  window.CD_setLang = function (lang) {
    try { localStorage.setItem('cd-lang', lang); } catch (e) {}
    apply();
    window.dispatchEvent(new CustomEvent('cd-lang', { detail: lang }));
  };
  window.CD_getLang = get;

  function boot() {
    apply();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('cd-lang', schedule);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
