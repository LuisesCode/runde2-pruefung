import type { Chapter } from './types'

const flowMarkers = `<defs>
      <marker id="afR" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#5a6079"/></marker>
      <marker id="afL" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M9,0 L0,4.5 L9,9 z" fill="#5a6079"/></marker>
      <marker id="afD" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,0 L4.5,9 z" fill="#5a6079"/></marker>
    </defs>`

export const chapter5: Chapter = {
  id: 'kap5',
  number: 5,
  title: 'Organisationsstrukturen',
  short: 'Organisation',
  color: 'green',
  diagrams: [
    {
      id: 'd17',
      number: 17,
      title: 'Aufbauorganisation',
      subtitle: 'Modibasiert (Mo–Mi/Do–So) UND funktional (Bar-Service/Community-Host) — flach &amp; agil.',
      bullets: [
        'Modibasiert (Mo–Mi / Do–So) als erste Ebene, funktional (Bar-Service / Community-Host) als zweite',
        'Inhaberteam (Geschäftsführung) strategisch, Schichtleitung rotierend operativ entscheidungsbefugt',
        'Wenige Hierarchieebenen + Team-Chat-Tool → schnelle Reaktion auf Kundenwünsche (VUCA)',
        'Cross-Training als Flexibilitätspuffer bei Personalausfällen',
        'Merksatz: Zwei Segment-Einheiten, je zwei Funktionsrollen, ein Frühwarnsystem',
      ],
      exam: [
        'Unsere Aufbauorganisation kombiniert zwei Dimensionen: modibasiert nach Mo–Mi/Do–So, weil sich Marktveränderungen zuerst in einem Kundensegment zeigen, und funktional nach Bar-Service/Community-Host, weil Getränkeservice und Spielleitung unterschiedliche Fähigkeiten verlangen.',
        'Die flache, agile Struktur mit rotierender Schichtleitung und Team-Chat-Tool ermöglicht schnelle Reaktionen auf Kundenwünsche und Marktveränderungen — wichtig in einem VUCA-Umfeld mit hoher Nachahmungsgefahr.',
      ],
      explain:
        'Modibasiert (Mo–Mi/Do–So) organisiert, weil sich Marktveränderungen zuerst in einem Segment zeigen; funktional (Bar-Service/Community-Host) organisiert, weil Getränkeservice und Spielleitung/Turniermoderation unterschiedliche Kompetenzen brauchen. Cross-Training zwischen den Rollen bleibt der Flexibilitätspuffer bei Ausfällen.',
      merksatz: 'Zwei Segment-Einheiten (Mo–Mi/Do–So), je nach Bedarf zwei Funktionsrollen (Bar-Service/Community-Host) — ein Frühwarnsystem, ein Flexibilitätspuffer (Cross-Training).',
      svg: `<svg viewBox="0 0 700 480" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrDown4" markerWidth="10" markerHeight="10" refX="5" refY="1" orient="auto">
        <path d="M0,0 L10,0 L5,9 z" fill="#5a6079"/>
      </marker>
      <marker id="arrLR" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto">
        <path d="M0,0 L9,4.5 L0,9 z" fill="#4ade80"/>
      </marker>
      <marker id="arrRL" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto">
        <path d="M9,0 L0,4.5 L9,9 z" fill="#4ade80"/>
      </marker>
    </defs>
    <rect x="200" y="10" width="300" height="65" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="350" y="32" text-anchor="middle" font-size="12" font-weight="bold" fill="#a78bfa">GESCHÄFTSFÜHRUNG (INHABERTEAM)</text>
    <text x="350" y="50" text-anchor="middle" font-size="10" fill="#eceef5">Strategie · Investitionen (4-Augen) ·</text>
    <text x="350" y="64" text-anchor="middle" font-size="10" fill="#eceef5">Compliance-Gesamtverantwortung</text>

    <line x1="280" y1="75" x2="190" y2="118" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown4)"/>
    <line x1="420" y1="75" x2="510" y2="118" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown4)"/>

    <rect x="60" y="120" width="260" height="48" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="190" y="140" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#34d3c4">Schichtleitung Mo–Mi (rotierend)</text>
    <text x="190" y="157" text-anchor="middle" font-size="9.5" fill="#eceef5">operative Entscheidungsbefugnis</text>

    <rect x="380" y="120" width="260" height="48" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="510" y="140" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">Schichtleitung Do–So (rotierend)</text>
    <text x="510" y="157" text-anchor="middle" font-size="9.5" fill="#eceef5">operative Entscheidungsbefugnis</text>

    <line x1="190" y1="168" x2="190" y2="200" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown4)"/>
    <line x1="450" y1="168" x2="450" y2="200" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown4)"/>
    <line x1="570" y1="168" x2="570" y2="200" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown4)"/>

    <rect x="60" y="202" width="260" height="88" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="190" y="238" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#eceef5">Bar-Service</text>
    <text x="190" y="256" text-anchor="middle" font-size="10" fill="#9aa0b4">Getränke, Theke, Abrechnung</text>
    <text x="190" y="272" text-anchor="middle" font-size="10" fill="#9aa0b4">(Mo–Mi Kernrolle)</text>

    <rect x="380" y="202" width="260" height="40" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="510" y="226" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#eceef5">Bar-Service</text>
    <text x="510" y="238" text-anchor="middle" font-size="9" fill="#9aa0b4">Getränke, Theke, Abrechnung</text>

    <rect x="380" y="250" width="260" height="40" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="510" y="266" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#eceef5">Community-Host / Spielleitung</text>
    <text x="510" y="280" text-anchor="middle" font-size="9" fill="#9aa0b4">Spielerklärung, Turniere, Events</text>

    <line x1="320" y1="245" x2="380" y2="222" stroke="#4ade80" stroke-width="2" marker-end="url(#arrLR)" marker-start="url(#arrRL)"/>
    <text x="350" y="308" text-anchor="middle" font-size="10.5" fill="#4ade80">Cross-Training / Flexibilitätspuffer bei Ausfällen</text>

    <rect x="20" y="360" width="660" height="60" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-dasharray="4 3"/>
    <text x="350" y="385" text-anchor="middle" font-size="11" fill="#9aa0b4">Wöchentliche Feedbackrunden = bidirektionales Frühwarnsystem</text>
    <text x="350" y="402" text-anchor="middle" font-size="11" fill="#9aa0b4">zum Inhaberteam bei Kundenerwartungs-/Marktveränderungen</text>
  </svg>`,
    },
    {
      id: 'd18',
      number: 18,
      title: 'Prozess: QR-Bestellung',
      subtitle: 'Ablauforganisation — vereinfachtes Flussdiagramm.',
      bullets: [
        'QR-Scan → Auswahl → Weiterleitung an Bar/Küche → Zubereitung/Lieferung → Bezahlung → Feedback',
        'Läuft autonom ohne Rückfrage beim Inhaberteam',
        'Feedback schließt den Kreis zum PDCA aus Kapitel 3',
        'Merksatz: Bestellprozess ist Kunden- UND Qualitätsdatenquelle zugleich',
      ],
      exam: [
        'Der QR-Bestellprozess läuft weitgehend autonom ab und reduziert dadurch den Personalbedarf im laufenden Betrieb spürbar, was unser Kostensenkungsziel unterstützt.',
        'Gleichzeitig liefert das optionale Feedback am Ende jeder Bestellung die Datenbasis für unseren PDCA-Zyklus aus dem Qualitätsmanagement-Kapitel.',
      ],
      explain:
        'Der Prozess läuft ohne Rückfrage beim Inhaberteam — Ausnahmen (Reklamationen) eskalieren über die Schichtleitung.',
      merksatz: 'QR-Bestellung schließt den Kreis zurück zum PDCA aus Kapitel 3.',
      svg: `<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg">
    ${flowMarkers}
    <rect x="15" y="20" width="210" height="110" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="120" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#34d3c4">1. QR-SCAN</text>
    <text x="120" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Gast scannt Code am Tisch,</text>
    <text x="120" y="86" text-anchor="middle" font-size="10" fill="#eceef5">öffnet digitale Karte</text>
    <line x1="225" y1="75" x2="255" y2="75" stroke="#5a6079" stroke-width="2" marker-end="url(#afR)"/>

    <rect x="255" y="20" width="210" height="110" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="360" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">2. AUSWAHL</text>
    <text x="360" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Getränke/Snacks digital</text>
    <text x="360" y="86" text-anchor="middle" font-size="10" fill="#eceef5">wählen und senden</text>
    <line x1="465" y1="75" x2="495" y2="75" stroke="#5a6079" stroke-width="2" marker-end="url(#afR)"/>

    <rect x="495" y="20" width="210" height="110" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="600" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#a78bfa">3. WEITERLEITUNG</text>
    <text x="600" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Bestellung erscheint auf</text>
    <text x="600" y="86" text-anchor="middle" font-size="10" fill="#eceef5">Bar-/Küchendisplay</text>
    <line x1="600" y1="130" x2="600" y2="200" stroke="#5a6079" stroke-width="2" marker-end="url(#afD)"/>

    <rect x="495" y="200" width="210" height="110" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="600" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#f87171">4. ZUBEREITUNG</text>
    <text x="600" y="250" text-anchor="middle" font-size="10" fill="#eceef5">&amp; Lieferung an den Tisch</text>
    <line x1="495" y1="255" x2="465" y2="255" stroke="#5a6079" stroke-width="2" marker-end="url(#afL)"/>

    <rect x="255" y="200" width="210" height="110" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="360" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#eceef5">5. BEZAHLUNG</text>
    <text x="360" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Digital bei Bestellung</text>
    <text x="360" y="266" text-anchor="middle" font-size="10" fill="#eceef5">oder am Ende der Session</text>
    <line x1="255" y1="255" x2="225" y2="255" stroke="#5a6079" stroke-width="2" marker-end="url(#afL)"/>

    <rect x="15" y="200" width="210" height="110" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="120" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#4ade80">6. FEEDBACK</text>
    <text x="120" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Optionale Bewertung</text>
    <text x="120" y="266" text-anchor="middle" font-size="10" fill="#eceef5">→ PDCA-Zyklus (Kap. 3)</text>
  </svg>`,
    },
    {
      id: 'd19',
      number: 19,
      title: 'Prozess: Reservierung Spielzone',
      subtitle: 'Ablauforganisation — vereinfachtes Flussdiagramm.',
      bullets: [
        'Slot-Buchung → automatische Bestätigung + Hardware-Kopplung → Check-in → Nutzung → Erinnerung → Freigabe',
        'Spielzone deckt sowohl Brettspiel-Tische als auch Gaming-Stationen ab',
        'Bestätigung koppelt gleichzeitig die Energiesteuerung (Kapitel 3)',
        'Do–So-Team bestätigt den Check-in vor Ort',
        'Merksatz: Reservierung ist Kundenprozess UND Energiesteuerung zugleich',
      ],
      exam: [
        'Der Reservierungsprozess für die Spielzonen erfüllt eine Doppelfunktion: Er steuert die Kundenerfahrung und koppelt gleichzeitig die Aktivierung der Gaming-Hardware.',
        'Diese Verzahnung zeigt, wie eng Organisationsgestaltung und die zuvor erarbeiteten Nachhaltigkeitsmaßnahmen bei uns zusammenhängen.',
      ],
      explain:
        'Schritt 2 ist der entscheidende Verknüpfungspunkt zu Kapitel 3: Die Slot-Buchung ist gleichzeitig das Energiesteuerungsinstrument.',
      merksatz: 'Reservierung = Kundenprozess UND Energiesteuerung in einem Schritt.',
      svg: `<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg">
    ${flowMarkers}
    <rect x="15" y="20" width="210" height="110" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="120" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#34d3c4">1. SLOT-BUCHUNG</text>
    <text x="120" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Online oder vor Ort,</text>
    <text x="120" y="86" text-anchor="middle" font-size="10" fill="#eceef5">Brettspiel-Tisch oder Gaming-Station</text>
    <line x1="225" y1="75" x2="255" y2="75" stroke="#5a6079" stroke-width="2" marker-end="url(#afR)"/>

    <rect x="255" y="20" width="210" height="110" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="360" y="45" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">2. AUTOM. BESTÄTIGUNG</text>
    <text x="360" y="68" text-anchor="middle" font-size="10" fill="#eceef5">+ koppelt Hardware-Aktivierung</text>
    <text x="360" y="84" text-anchor="middle" font-size="10" fill="#eceef5">(Energiesteuerung, Kap. 3)</text>
    <line x1="465" y1="75" x2="495" y2="75" stroke="#5a6079" stroke-width="2" marker-end="url(#afR)"/>

    <rect x="495" y="20" width="210" height="110" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="600" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#a78bfa">3. CHECK-IN</text>
    <text x="600" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Do–So-Team bestätigt</text>
    <text x="600" y="86" text-anchor="middle" font-size="10" fill="#eceef5">Ankunft vor Ort</text>
    <line x1="600" y1="130" x2="600" y2="200" stroke="#5a6079" stroke-width="2" marker-end="url(#afD)"/>

    <rect x="495" y="200" width="210" height="110" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="600" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#f87171">4. NUTZUNG</text>
    <text x="600" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Gast spielt im</text>
    <text x="600" y="266" text-anchor="middle" font-size="10" fill="#eceef5">gebuchten Zeitfenster</text>
    <line x1="495" y1="255" x2="465" y2="255" stroke="#5a6079" stroke-width="2" marker-end="url(#afL)"/>

    <rect x="255" y="200" width="210" height="110" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="360" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#eceef5">5. ERINNERUNG</text>
    <text x="360" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Automat. Hinweis 5 Min.</text>
    <text x="360" y="266" text-anchor="middle" font-size="10" fill="#eceef5">vor Slot-Ende</text>
    <line x1="255" y1="255" x2="225" y2="255" stroke="#5a6079" stroke-width="2" marker-end="url(#afL)"/>

    <rect x="15" y="200" width="210" height="110" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="120" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#4ade80">6. FREIGABE</text>
    <text x="120" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Zone wird frei für</text>
    <text x="120" y="266" text-anchor="middle" font-size="10" fill="#eceef5">nächste Reservierung</text>
  </svg>`,
    },
    {
      id: 'd20',
      number: 20,
      title: 'Prozess: Turnierablauf',
      subtitle: 'Ablauforganisation — Playbook aus Kapitel 3 operationalisiert.',
      bullets: [
        'Anmeldung → Check-in → automatisierte Bracket-Erstellung → Durchführung → Siegerehrung → Feedback/Doku',
        'Gilt für Brettspiel- UND Gaming-Turniere gleichermaßen',
        'Rechtlich abgesichert: Skill-Games-Regel + Sachpreise/Gutscheine statt Bargeld (kein Glücksspielrecht)',
        'Feedback fließt in die nächste Playbook-Iteration',
        'Merksatz: Sichtbar gemachtes Playbook – jedes Turnier verbessert das nächste',
      ],
      exam: [
        'Der Turnierablauf macht unser Playbook aus dem Qualitätsmanagement-Kapitel Schritt für Schritt sichtbar und gilt gleichermaßen für Brettspiel- und Gaming-Turniere.',
        'Rechtlich sind alle Turniere als Skill Games mit Sachpreisen statt Bargeld ausgelegt, wodurch das Glücksspielrecht nicht greift — das haben wir bereits im Risikoregister als abgesichertes Risiko eingeordnet.',
      ],
      explain:
        'Schritt 6 schließt den Kreis zu Kapitel 3 — jedes Turnier verbessert das Playbook für das nächste, statt jedes Mal neu zu improvisieren.',
      merksatz: 'Der Turnierablauf ist das operative Playbook aus Kapitel 3, Schritt für Schritt sichtbar gemacht.',
      svg: `<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg">
    ${flowMarkers}
    <rect x="15" y="20" width="210" height="110" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="120" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#34d3c4">1. ANMELDUNG</text>
    <text x="120" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Online/vor Ort, ggf.</text>
    <text x="120" y="86" text-anchor="middle" font-size="10" fill="#eceef5">kleine Startgebühr</text>
    <line x1="225" y1="75" x2="255" y2="75" stroke="#5a6079" stroke-width="2" marker-end="url(#afR)"/>

    <rect x="255" y="20" width="210" height="110" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="360" y="48" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">2. CHECK-IN</text>
    <text x="360" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Teilnahme wird am</text>
    <text x="360" y="86" text-anchor="middle" font-size="10" fill="#eceef5">Turniertag bestätigt</text>
    <line x1="465" y1="75" x2="495" y2="75" stroke="#5a6079" stroke-width="2" marker-end="url(#afR)"/>

    <rect x="495" y="20" width="210" height="110" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="600" y="45" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#a78bfa">3. BRACKET-ERSTELLUNG</text>
    <text x="600" y="68" text-anchor="middle" font-size="10" fill="#eceef5">Automatisiert nach</text>
    <text x="600" y="84" text-anchor="middle" font-size="10" fill="#eceef5">Playbook (Kap. 3)</text>
    <line x1="600" y1="130" x2="600" y2="200" stroke="#5a6079" stroke-width="2" marker-end="url(#afD)"/>

    <rect x="495" y="200" width="210" height="110" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="600" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#f87171">4. DURCHFÜHRUNG</text>
    <text x="600" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Feste Moderation nach</text>
    <text x="600" y="266" text-anchor="middle" font-size="10" fill="#eceef5">Fairness-Regeln</text>
    <line x1="495" y1="255" x2="465" y2="255" stroke="#5a6079" stroke-width="2" marker-end="url(#afL)"/>

    <rect x="255" y="200" width="210" height="110" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="360" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#eceef5">5. SIEGEREHRUNG</text>
    <text x="360" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Community-Moment,</text>
    <text x="360" y="266" text-anchor="middle" font-size="10" fill="#eceef5">Preisvergabe</text>
    <line x1="255" y1="255" x2="225" y2="255" stroke="#5a6079" stroke-width="2" marker-end="url(#afL)"/>

    <rect x="15" y="200" width="210" height="110" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="120" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#4ade80">6. FEEDBACK &amp; DOKU</text>
    <text x="120" y="250" text-anchor="middle" font-size="10" fill="#eceef5">Fließt in nächste</text>
    <text x="120" y="266" text-anchor="middle" font-size="10" fill="#eceef5">Playbook-Iteration (PDCA)</text>

    <text x="360" y="325" text-anchor="middle" font-size="10.5" fill="#9aa0b4">Gilt für Brettspiel- UND Gaming-Turniere · Sachpreise/Gutscheine statt Bargeld = kein Glücksspielrecht</text>
  </svg>`,
    },
  ],
}
