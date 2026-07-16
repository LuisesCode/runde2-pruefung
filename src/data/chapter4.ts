import type { Chapter } from './types'

export const chapter4: Chapter = {
  id: 'kap4',
  number: 4,
  title: 'Risikomanagement',
  short: 'Risiko',
  color: 'red',
  diagrams: [
    {
      id: 'd13',
      number: 13,
      title: 'Risikoregister',
      subtitle: 'Vier Risikofelder, verdichtet aus Kapitel 1–3.',
      bullets: [
        '4 Felder: Rechtlich, Wirtschaftlich, Operativ, Markt/Reputation',
        'Neu ergänzt: Nachahmungsrisiko (Konzept leicht kopierbar), Mindestlohnsteigerung 2026/2027',
        'Rechtlich jetzt gelöst: Skill-Games-Regel statt Glücksspielrecht bei Turnieren',
        'Merksatz: Kein Risiko ist neu erfunden',
      ],
      exam: [
        'Unser Risikoregister bündelt systematisch vier Risikofelder, die größtenteils bereits in den vorherigen Kapiteln angelegt wurden.',
        'Neu hinzugekommen ist das Nachahmungsrisiko aus der Branchenanalyse — leichte Kopierbarkeit ist laut Porter eine reale Bedrohung, der wir mit unserem Community-System aktiv begegnen.',
      ],
      explain:
        'Alle vier Felder wurden bereits in Kapitel 1–3 einzeln angelegt — Kapitel 4 bündelt sie erstmals systematisch zu einem Risikoregister. Neu ergänzt sind das Nachahmungsrisiko (aus der Five-Forces-Analyse) und die Mindestlohnsteigerung; das Glücksspielrecht bei Turnieren gilt durch die Skill-Games-Regel als weitgehend gelöst.',
      merksatz: 'Kein Risiko ist neu erfunden — alle sind Konsequenzen aus Kapitel 1–3, ergänzt um das Nachahmungsrisiko aus der Branchenanalyse.',
      svg: `<svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="430" height="200" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="230" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">RECHTLICH</text>
    <text x="30" y="68" font-size="10.5" fill="#eceef5">• Glücksspielrecht bei Turnieren — gelöst über</text>
    <text x="30" y="84" font-size="10.5" fill="#eceef5">  Skill Games + Sachpreise statt Bargeld</text>
    <text x="30" y="104" font-size="10.5" fill="#eceef5">• Lizenzpflicht öffentliche Videospielwiedergabe</text>
    <text x="30" y="124" font-size="10.5" fill="#eceef5">• Kindl-Vertragsausstieg (Fristen, Vertragsstrafen)</text>

    <rect x="460" y="15" width="430" height="200" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="675" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">WIRTSCHAFTLICH</text>
    <text x="475" y="68" font-size="10.5" fill="#eceef5">• Nachahmungsrisiko: Konzept leicht kopierbar</text>
    <text x="475" y="84" font-size="10.5" fill="#eceef5">  (siehe Porter) — Gegenmaßnahme: Community-System</text>
    <text x="475" y="104" font-size="10.5" fill="#eceef5">• Kostendruck: Mindestlohn 2026/2027 + Investition</text>
    <text x="475" y="120" font-size="10.5" fill="#eceef5">  vs. Kostensenkung −20%</text>
    <text x="475" y="140" font-size="10.5" fill="#eceef5">• Kannibalisierung Stammkunden beim Umbau</text>

    <rect x="15" y="230" width="430" height="210" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="230" y="257" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">OPERATIV</text>
    <text x="30" y="283" font-size="10.5" fill="#eceef5">• Kapazität/Koordination im Doppelbetrieb,</text>
    <text x="30" y="299" font-size="10.5" fill="#eceef5">  Personalfluktuation in Umstellungsphase</text>
    <text x="30" y="319" font-size="10.5" fill="#eceef5">• Gesteuerter Energie-Zielkonflikt (Kap. 3)</text>
    <text x="30" y="339" font-size="10.5" fill="#eceef5">• Datenschutz/IT-Sicherheit, Arbeitsunfälle</text>

    <rect x="460" y="230" width="430" height="210" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="675" y="257" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">MARKT/REPUTATION</text>
    <text x="475" y="283" font-size="10.5" fill="#eceef5">• Citywide-Wettbewerb (LVL, GameState, Electric Social)</text>
    <text x="475" y="303" font-size="10.5" fill="#eceef5">• Jugendschutzverstöße als Reputationsrisiko</text>
    <text x="475" y="323" font-size="10.5" fill="#eceef5">• Verwässerung der Trennschärfe Mo–Mi/Do–So</text>
  </svg>`,
    },
    {
      id: 'd14',
      number: 14,
      title: 'Risikoebenen: Normativ – Strategisch – Operativ',
      subtitle: 'Leitplanken wirken nach unten, Eskalation wirkt nach oben.',
      bullets: [
        'Normativ gibt Leitplanken vor (Jugendschutz, Nachbarschaft, Diversifizierung)',
        'Strategisch: Trennschärfe, rechtliche Klärung, Wettbewerbsmonitoring',
        'Operativ: Energiesteuerung, Datenschutz, Kapazitätsplanung',
        'Merksatz: Operative Risiken eskalieren bei Versäumnis nach oben',
      ],
      exam: [
        'Wir ordnen unsere Risikosteuerung explizit auf drei Ebenen: Normative Leitplanken geben die Richtung vor, strategische Maßnahmen sichern die Positionierung ab, operative Maßnahmen greifen im Tagesgeschäft.',
        'Entscheidend ist die Rückkopplung zwischen den Ebenen, denn ein ungesteuertes operatives Risiko kann schnell zu einem normativen Reputationsrisiko eskalieren.',
      ],
      explain:
        'Die drei Ebenen sind rückgekoppelt: Ein operatives Risiko (z. B. Energie/Lärm) wird bei Eskalation — etwa einer Anwohnerbeschwerde — schnell zum normativen Reputationsrisiko.',
      merksatz: 'Normativ gibt vor, Operativ eskaliert zurück — keine Einbahnstraße.',
      svg: `<svg viewBox="0 0 700 560" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrDown3" markerWidth="10" markerHeight="10" refX="5" refY="9" orient="auto">
        <path d="M0,0 L10,0 L5,9 z" fill="#a78bfa"/>
      </marker>
      <marker id="arrUp3" markerWidth="10" markerHeight="10" refX="5" refY="1" orient="auto">
        <path d="M0,9 L5,0 L10,9 z" fill="#f87171"/>
      </marker>
    </defs>
    <rect x="60" y="20" width="580" height="120" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2.5"/>
    <text x="350" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">NORMATIV</text>
    <text x="350" y="72" text-anchor="middle" font-size="10.5" fill="#eceef5">Jugendschutz &amp; Gleichwertigkeit als Leitplanke ·</text>
    <text x="350" y="90" text-anchor="middle" font-size="10.5" fill="#eceef5">Skill-Games-Prinzip statt Glücksspiel bei Turnieren ·</text>
    <text x="350" y="108" text-anchor="middle" font-size="10.5" fill="#eceef5">Lieferanten-Diversifizierung als Prinzip</text>

    <rect x="60" y="220" width="580" height="120" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2.5"/>
    <text x="350" y="248" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">STRATEGISCH</text>
    <text x="350" y="272" text-anchor="middle" font-size="10.5" fill="#eceef5">Wettbewerbsmonitoring gegen Nachahmung ·</text>
    <text x="350" y="290" text-anchor="middle" font-size="10.5" fill="#eceef5">Trennschärfe Mo–Mi/Do–So über KPIs überwachen ·</text>
    <text x="350" y="308" text-anchor="middle" font-size="10.5" fill="#eceef5">Rechtliche Klärung vor Vollumsetzung</text>

    <rect x="60" y="420" width="580" height="120" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2.5"/>
    <text x="350" y="448" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">OPERATIV</text>
    <text x="350" y="472" text-anchor="middle" font-size="10.5" fill="#eceef5">Energiesteuerung über Reservierungssystem ·</text>
    <text x="350" y="490" text-anchor="middle" font-size="10.5" fill="#eceef5">Datenschutzmaßnahmen mit Zuständigkeit ·</text>
    <text x="350" y="508" text-anchor="middle" font-size="10.5" fill="#eceef5">Kapazitätsplanung mit Schulungspuffern</text>

    <line x1="30" y1="140" x2="30" y2="420" stroke="#a78bfa" stroke-width="2" marker-end="url(#arrDown3)"/>
    <text x="18" y="280" font-size="10" fill="#a78bfa" transform="rotate(-90 18 280)" text-anchor="middle">gibt Leitplanken vor</text>

    <line x1="670" y1="420" x2="670" y2="140" stroke="#f87171" stroke-width="2" marker-end="url(#arrUp3)"/>
    <text x="683" y="280" font-size="10" fill="#f87171" transform="rotate(-90 683 280)" text-anchor="middle">eskaliert bei Versäumnis</text>
  </svg>`,
    },
    {
      id: 'd15',
      number: 15,
      title: 'Risiko-Priorisierungsmatrix',
      subtitle: 'Eintrittswahrscheinlichkeit × Auswirkung — die vier kritischsten Risiken oben rechts.',
      bullets: [
        'Achsen: Eintrittswahrscheinlichkeit × Auswirkung',
        '2 Top-Risiken im Quadrant "sofort steuern": Nachahmung, Kostendruck — ergänzt um Kannibalisierung/Personalüberlastung im selben Feld',
        'Jugendschutz/Glücksspielrecht (nach Mitigation)/Datenschutz: hohe Auswirkung, geringere Wahrscheinlichkeit → überwachen',
        'Merksatz: Zwei Top-Risiken oben rechts, mit klaren Gegenmaßnahmen je Risiko',
      ],
      exam: [
        "In unserer Risiko-Priorisierungsmatrix liegen zwei Risiken als klare Top-Priorität im Quadranten 'sofort steuern': das Nachahmungsrisiko und der Kostendruck aus Mindestlohn und Energie — ergänzt um Kannibalisierung der Stammkundschaft und Personalüberlastung im selben Feld.",
        'Für beide Top-Risiken haben wir konkrete Gegenmaßnahmen definiert: Nachahmung begegnen wir mit einem System aus Community, Events, Buchbarkeit und Spielevielfalt, das nicht einzeln kopierbar ist; Kostendruck mit Doppelerlös aus Getränken und Tischgebühr/Spielen sowie hoher Auslastung ohne Küche.',
      ],
      explain:
        'Nachahmungsrisiko und Kostendruck sind die zwei Risiken mit der höchsten Kombination aus Wahrscheinlichkeit und Auswirkung — sie bekommen deshalb explizite, im Diagramm benannte Gegenmaßnahmen. Kannibalisierung und Personalüberlastung liegen im selben Quadranten, sind aber Folgeeffekte, die durch die gleichen Maßnahmen mitgesteuert werden.',
      merksatz:
        'Sofort steuern: Nachahmung (→ Community-System) und Kostendruck (→ Doppelerlös + hohe Auslastung) — mit klaren, im Case benannten Gegenmaßnahmen.',
      svg: `<svg viewBox="0 0 640 620" xmlns="http://www.w3.org/2000/svg">
    <rect x="80" y="40" width="250" height="250" fill="#241a30" opacity="0.55"/>
    <rect x="330" y="40" width="250" height="250" fill="#2a1414" opacity="0.55"/>
    <rect x="80" y="290" width="250" height="250" fill="#141824" opacity="0.55"/>
    <rect x="330" y="290" width="250" height="250" fill="#3a2a12" opacity="0.55"/>

    <text x="205" y="70" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#a78bfa">ÜBERWACHEN</text>
    <text x="455" y="70" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#f87171">SOFORT STEUERN</text>
    <text x="205" y="560" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#7d8296">AKZEPTIEREN</text>
    <text x="455" y="560" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">ROUTINEMÄSSIG</text>

    <line x1="80" y1="40" x2="80" y2="540" stroke="#5a6079" stroke-width="1.5"/>
    <line x1="80" y1="540" x2="580" y2="540" stroke="#5a6079" stroke-width="1.5"/>
    <text x="330" y="580" text-anchor="middle" font-size="13" fill="#9aa0b4">Eintrittswahrscheinlichkeit →</text>
    <text x="30" y="290" text-anchor="middle" font-size="13" fill="#9aa0b4" transform="rotate(-90 30 290)">Auswirkung →</text>

    <circle cx="490" cy="90" r="10" fill="#f87171"/><text x="356" y="80" font-size="11" font-weight="bold" fill="#eceef5">Nachahmungsrisiko (strategisch)</text>
    <circle cx="500" cy="140" r="10" fill="#f87171"/><text x="356" y="150" font-size="11" font-weight="bold" fill="#eceef5">Kostendruck (Mindestlohn, Energie)</text>
    <circle cx="460" cy="185" r="6" fill="#fca5a5"/><text x="356" y="196" font-size="10" fill="#9aa0b4">Kannibalisierung Stammkunden</text>
    <circle cx="510" cy="220" r="6" fill="#fca5a5"/><text x="356" y="230" font-size="10" fill="#9aa0b4">Personalüberlastung</text>

    <circle cx="150" cy="90" r="7" fill="#a78bfa"/><text x="90" y="85" font-size="10.5" fill="#eceef5">Jugendschutzverstoß</text>
    <circle cx="175" cy="135" r="7" fill="#a78bfa"/><text x="90" y="130" font-size="10.5" fill="#eceef5">Glücksspielrecht (nach Mitigation)</text>
    <circle cx="185" cy="180" r="7" fill="#a78bfa"/><text x="90" y="175" font-size="10.5" fill="#eceef5">Datenschutzvorfall</text>

    <circle cx="330" cy="290" r="7" fill="#eceef5"/><text x="342" y="285" font-size="10.5" fill="#eceef5">Citywide-Wettbewerb</text>
    <circle cx="140" cy="480" r="6" fill="#7d8296"/><text x="88" y="500" font-size="10" fill="#9aa0b4">Arbeitsunfälle</text>

    <circle cx="470" cy="420" r="7" fill="#ffb020"/><text x="356" y="440" font-size="10.5" fill="#eceef5">Energie-Zielkonflikt</text>
  </svg>`,
    },
    {
      id: 'd16',
      number: 16,
      title: 'Compliance & Business Continuity',
      subtitle: 'Sechs schlanke Bausteine statt Regelwerk ohne Träger — inklusive Ausfallsicherheit.',
      bullets: [
        'Checklisten (Jugendschutz, Turnierfairness) statt Regelwerk',
        'Vier-Augen-Prinzip bei Investitionen',
        'Kurzschulungen, Feedbackkanal, feste Verantwortlichkeiten',
        'Neu: Business Continuity — kein Getränke-Exklusivvertrag, Backup-Reservierungsliste, Springer-Pool',
        'Merksatz: Jede Regel braucht einen benannten Träger',
      ],
      exam: [
        'Unser Compliance-Konzept basiert auf sechs schlanken, praktikablen Bausteinen statt einem bürokratischen Regelwerk, wobei jeder Baustein einer klar benannten Person zugeordnet ist.',
        'Business Continuity ergänzt das um Ausfallsicherheit: Ohne Getränke-Exklusivvertrag sind wir resilient bei Lieferengpässen, eine manuelle Reservierungsliste und ein Springer-Pool fangen System- bzw. Personalausfälle auf.',
      ],
      explain:
        'Kein Baustein funktioniert isoliert: Checklisten brauchen feste Rollen, die sie kontrollieren; der Feedbackkanal braucht Schulungen, damit Mitarbeitende wissen, was meldenswert ist. Business Continuity stellt sicher, dass der Betrieb auch bei Liefer-, System- oder Personalausfällen weiterläuft, statt nur auf dem Papier zu funktionieren.',
      merksatz: 'Jede Regel braucht einen benannten Träger — und ein Backup-Plan, falls Technik, Lieferant oder Personal ausfallen.',
      svg: `<svg viewBox="0 0 760 660" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrIn2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 z" fill="#5a6079"/>
      </marker>
    </defs>
    <circle cx="380" cy="310" r="85" fill="#1b1e2b" stroke="#4ade80" stroke-width="2.5"/>
    <text x="380" y="300" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#4ade80">REGELTREUE</text>
    <text x="380" y="318" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#4ade80">SICHERN</text>
    <text x="380" y="336" text-anchor="middle" font-size="9.5" fill="#eceef5">(Runde 2)</text>

    <rect x="270" y="10" width="220" height="95" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="380" y="35" text-anchor="middle" font-size="11" font-weight="bold" fill="#34d3c4">CHECKLISTEN</text>
    <text x="380" y="55" text-anchor="middle" font-size="10" fill="#eceef5">Jugendschutz &amp;</text>
    <text x="380" y="70" text-anchor="middle" font-size="10" fill="#eceef5">Turnierfairness,</text>
    <text x="380" y="85" text-anchor="middle" font-size="10" fill="#eceef5">angelehnt an Playbooks</text>
    <line x1="380" y1="105" x2="380" y2="228" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn2)"/>

    <rect x="530" y="130" width="215" height="95" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="637" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffb020">VIER-AUGEN-PRINZIP</text>
    <text x="637" y="172" text-anchor="middle" font-size="10" fill="#eceef5">Investitionsentscheidungen</text>
    <text x="637" y="187" text-anchor="middle" font-size="10" fill="#eceef5">immer zu zweit im</text>
    <text x="637" y="202" text-anchor="middle" font-size="10" fill="#eceef5">Inhaberteam</text>
    <line x1="530" y1="200" x2="450" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn2)"/>

    <rect x="530" y="390" width="215" height="95" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="637" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#a78bfa">KURZSCHULUNGEN</text>
    <text x="637" y="432" text-anchor="middle" font-size="10" fill="#eceef5">Wiederkehrend statt</text>
    <text x="637" y="447" text-anchor="middle" font-size="10" fill="#eceef5">einmalig — z. B. 15 Min.</text>
    <text x="637" y="462" text-anchor="middle" font-size="10" fill="#eceef5">vor Schichtbeginn</text>
    <line x1="530" y1="420" x2="450" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn2)"/>

    <rect x="15" y="390" width="215" height="95" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="122" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">FEEDBACKKANAL</text>
    <text x="122" y="432" text-anchor="middle" font-size="10" fill="#eceef5">Niedrigschwellig, auch</text>
    <text x="122" y="447" text-anchor="middle" font-size="10" fill="#eceef5">für Regelverstöße —</text>
    <text x="122" y="462" text-anchor="middle" font-size="10" fill="#eceef5">wöchentliches Kurzgespräch</text>
    <line x1="230" y1="420" x2="310" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn2)"/>

    <rect x="15" y="130" width="215" height="95" rx="10" fill="#1b1e2b" stroke="#eceef5" stroke-width="2"/>
    <text x="122" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#eceef5">FESTE ROLLEN</text>
    <text x="122" y="172" text-anchor="middle" font-size="10" fill="#eceef5">Compliance-Gesamt-</text>
    <text x="122" y="187" text-anchor="middle" font-size="10" fill="#eceef5">verantwortung im</text>
    <text x="122" y="202" text-anchor="middle" font-size="10" fill="#eceef5">Inhaberteam benannt</text>
    <line x1="230" y1="200" x2="310" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn2)"/>

    <rect x="270" y="520" width="220" height="100" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="380" y="544" text-anchor="middle" font-size="11" font-weight="bold" fill="#34d3c4">BUSINESS CONTINUITY</text>
    <text x="380" y="564" text-anchor="middle" font-size="10" fill="#eceef5">Kein Getränke-Exklusivvertrag,</text>
    <text x="380" y="580" text-anchor="middle" font-size="10" fill="#eceef5">Backup-Reservierungsliste bei</text>
    <text x="380" y="596" text-anchor="middle" font-size="10" fill="#eceef5">Systemausfall, Springer-Pool</text>
    <line x1="380" y1="395" x2="380" y2="518" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn2)"/>
  </svg>`,
    },
  ],
}
