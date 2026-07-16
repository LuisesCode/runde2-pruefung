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
        'Neu ergänzt: unerprobte Lieferantenbeziehungen, Personalfluktuation',
        'Alles aus Kapitel 1–3 systematisch verdichtet',
        'Merksatz: Kein Risiko ist neu erfunden',
      ],
      exam: [
        'Unser Risikoregister bündelt systematisch vier Risikofelder, die größtenteils bereits in den vorherigen Kapiteln angelegt wurden.',
        'Dieses Vorgehen zeigt, dass unser Risikomanagement konsistent auf der bisherigen Analyse aufbaut, statt Risiken isoliert neu zu erfinden.',
      ],
      explain:
        'Alle vier Felder wurden bereits in Kapitel 1–3 einzeln angelegt — Kapitel 4 bündelt sie erstmals systematisch zu einem Risikoregister und ergänzt zwei neue, umsetzungsnahe Risiken.',
      merksatz: 'Kein Risiko ist neu erfunden — alle sind Konsequenzen aus Kapitel 1–3.',
      svg: `<svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="430" height="200" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="230" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">RECHTLICH</text>
    <text x="30" y="68" font-size="10.5" fill="#eceef5">• Kindl-Vertragsausstieg (Fristen, Vertragsstrafen)</text>
    <text x="30" y="88" font-size="10.5" fill="#eceef5">• Lizenzpflicht öffentliche Videospielwiedergabe</text>
    <text x="30" y="108" font-size="10.5" fill="#eceef5">• Vergnügungssteuer/Konzession beim Fee-Modell</text>

    <rect x="460" y="15" width="430" height="200" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="675" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">WIRTSCHAFTLICH</text>
    <text x="475" y="68" font-size="10.5" fill="#eceef5">• Investition vs. Kostensenkung -20%</text>
    <text x="475" y="88" font-size="10.5" fill="#eceef5">• Kannibalisierung Stammkunden beim Umbau</text>
    <text x="475" y="108" font-size="10.5" fill="#eceef5">• Branchenweiter Nachfragerückgang</text>
    <text x="475" y="128" font-size="10.5" fill="#eceef5">• Neu: unerprobte Lieferantenbeziehungen</text>

    <rect x="15" y="230" width="430" height="210" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="230" y="257" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">OPERATIV</text>
    <text x="30" y="283" font-size="10.5" fill="#eceef5">• Kapazität/Koordination im Doppelbetrieb</text>
    <text x="30" y="303" font-size="10.5" fill="#eceef5">• Ungelöster Energie-Zielkonflikt</text>
    <text x="30" y="323" font-size="10.5" fill="#eceef5">• Datenschutz/IT-Sicherheit (QR-/Reservierungssystem)</text>
    <text x="30" y="343" font-size="10.5" fill="#eceef5">• Neu: Personalfluktuation in Umstellungsphase</text>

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
    <text x="350" y="90" text-anchor="middle" font-size="10.5" fill="#eceef5">Ansprechperson Nachbarschaft ·</text>
    <text x="350" y="108" text-anchor="middle" font-size="10.5" fill="#eceef5">Lieferanten-Diversifizierung als Prinzip</text>

    <rect x="60" y="220" width="580" height="120" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2.5"/>
    <text x="350" y="248" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">STRATEGISCH</text>
    <text x="350" y="272" text-anchor="middle" font-size="10.5" fill="#eceef5">Trennschärfe Mo–Mi/Do–So über KPIs überwachen ·</text>
    <text x="350" y="290" text-anchor="middle" font-size="10.5" fill="#eceef5">Rechtliche Klärung vor Vollumsetzung ·</text>
    <text x="350" y="308" text-anchor="middle" font-size="10.5" fill="#eceef5">Wettbewerbsmonitoring</text>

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
        '4 Risiken im Quadrant "sofort steuern": Recht, Kannibalisierung, Investition, Personal',
        'Jugendschutz/Datenschutz: hohe Auswirkung, geringere Wahrscheinlichkeit → überwachen',
        'Merksatz: Die vier priorisierten Risiken liegen konsequent oben rechts',
      ],
      exam: [
        "In unserer Risiko-Priorisierungsmatrix liegen vier Risiken konsequent im Quadranten 'sofort steuern': die rechtliche Doppelunsicherheit, die Kannibalisierung der Stammkundschaft, der Investitions-Kosten-Zielkonflikt und die Personalüberlastung.",
        'Diese Priorisierung begründet, warum wir unsere begrenzten Managementressourcen zuerst auf genau diese vier Risiken konzentrieren.',
      ],
      explain:
        'Die vier in Kapitel 4c priorisierten Risiken liegen konsequent im Quadranten "sofort steuern" — die Matrix bestätigt visuell, warum genau diese vier zuerst behandelt werden.',
      merksatz: 'Hohe Auswirkung + hohe Wahrscheinlichkeit = die vier priorisierten Risiken aus Kapitel 4c.',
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

    <circle cx="490" cy="90" r="8" fill="#f87171"/><text x="356" y="85" font-size="10.5" fill="#eceef5">Rechtl. Doppelunsicherheit</text>
    <circle cx="500" cy="140" r="8" fill="#f87171"/><text x="356" y="145" font-size="10.5" fill="#eceef5">Kannibalisierung Stammkunden</text>
    <circle cx="460" cy="180" r="8" fill="#f87171"/><text x="356" y="196" font-size="10.5" fill="#eceef5">Investition vs. −20% Kostenziel</text>
    <circle cx="510" cy="215" r="8" fill="#f87171"/><text x="356" y="228" font-size="10.5" fill="#eceef5">Personalüberlastung</text>

    <circle cx="150" cy="90" r="7" fill="#a78bfa"/><text x="90" y="85" font-size="10.5" fill="#eceef5">Jugendschutzverstoß</text>
    <circle cx="185" cy="150" r="7" fill="#a78bfa"/><text x="90" y="145" font-size="10.5" fill="#eceef5">Datenschutz/IT</text>

    <circle cx="330" cy="290" r="7" fill="#eceef5"/><text x="342" y="285" font-size="10.5" fill="#eceef5">Citywide-Wettbewerb</text>

    <circle cx="470" cy="420" r="7" fill="#ffb020"/><text x="356" y="440" font-size="10.5" fill="#eceef5">Energie-Zielkonflikt</text>
  </svg>`,
    },
    {
      id: 'd16',
      number: 16,
      title: 'Compliance-Konzept',
      subtitle: 'Fünf schlanke Bausteine statt Regelwerk ohne Träger.',
      bullets: [
        'Checklisten (Jugendschutz, Turnierfairness) statt Regelwerk',
        'Vier-Augen-Prinzip bei Investitionen',
        'Kurzschulungen, Feedbackkanal, feste Verantwortlichkeiten',
        'Merksatz: Jede Regel braucht einen benannten Träger',
      ],
      exam: [
        'Unser Compliance-Konzept basiert auf fünf schlanken, praktikablen Bausteinen statt einem bürokratischen Regelwerk, wobei jeder Baustein einer klar benannten Person zugeordnet ist.',
        'Ohne einen benannten Verantwortlichen bliebe jede Regel nur Papier – deshalb verknüpfen wir Compliance direkt mit unserer Governance-Struktur.',
      ],
      explain:
        'Kein Baustein funktioniert isoliert: Checklisten brauchen feste Rollen, die sie kontrollieren; der Feedbackkanal braucht Schulungen, damit Mitarbeitende wissen, was meldenswert ist.',
      merksatz: 'Jede Regel braucht einen benannten Träger — sonst bleibt Compliance Papier.',
      svg: `<svg viewBox="0 0 760 620" xmlns="http://www.w3.org/2000/svg">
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
  </svg>`,
    },
  ],
}
