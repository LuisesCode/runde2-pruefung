import type { Chapter } from './types'

export const chapter6: Chapter = {
  id: 'kap6',
  number: 6,
  title: 'Change Management',
  short: 'Change',
  color: 'blue',
  diagrams: [
    {
      id: 'd21',
      number: 21,
      title: 'ADKAR-Modell (Individualebene)',
      subtitle: 'Fünf Stufen, jede mit einer konkreten Runde-2-Maßnahme.',
      bullets: [
        '5 Stufen: Awareness, Desire, Knowledge, Ability, Reinforcement',
        'Awareness über Zahlen aus Kapitel 2, Knowledge inkl. Spielerklärung (Brettspiele)',
        'Ability über Probeturniere/Cross-Training',
        'Reinforcement über Feedbackrunden/KPI-Reviews',
        'Merksatz: "Desire" ist die kritischste Stufe, nicht "Knowledge"',
      ],
      exam: [
        "Auf individueller Ebene steuern wir den Wandel über das ADKAR-Modell, wobei aus unserer Sicht die Stufe 'Desire' die eigentliche Herausforderung darstellt, weil reines Wissen noch keine Akzeptanz schafft.",
        'Deshalb setzen wir auf aktive Beteiligung der Mitarbeitenden bei der Playbook-Gestaltung, um echte Veränderungsbereitschaft statt bloßer Duldung zu erzeugen.',
      ],
      explain:
        'ADKAR wirkt auf die einzelne Person — jede Stufe hat bei Runde 2 eine konkrete, bereits an anderer Stelle beschlossene Maßnahme, nichts ist neu erfunden.',
      merksatz: '"Desire" ist die kritischste Stufe, nicht "Knowledge" — Wissen allein überzeugt niemanden.',
      svg: `<svg viewBox="0 0 900 260" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="afR2" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#5a6079"/></marker>
    </defs>
    <rect x="10" y="20" width="160" height="200" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="90" y="45" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#a78bfa">AWARENESS</text>
    <text x="24" y="75" font-size="9.5" fill="#eceef5">Warum? Zahlen aus</text>
    <text x="24" y="90" font-size="9.5" fill="#eceef5">Kap. 2: Umsatzstagnation,</text>
    <text x="24" y="105" font-size="9.5" fill="#eceef5">Kneipensterben-Statistik</text>
    <line x1="170" y1="120" x2="190" y2="120" stroke="#5a6079" stroke-width="2" marker-end="url(#afR2)"/>

    <rect x="190" y="20" width="160" height="200" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="270" y="45" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">DESIRE</text>
    <text x="204" y="75" font-size="9.5" fill="#eceef5">Beteiligung statt</text>
    <text x="204" y="90" font-size="9.5" fill="#eceef5">Anordnung — Playbooks</text>
    <text x="204" y="105" font-size="9.5" fill="#eceef5">mitgestalten</text>
    <line x1="350" y1="120" x2="370" y2="120" stroke="#5a6079" stroke-width="2" marker-end="url(#afR2)"/>

    <rect x="370" y="20" width="160" height="200" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="450" y="45" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#34d3c4">KNOWLEDGE</text>
    <text x="384" y="75" font-size="9.5" fill="#eceef5">Schulungen QR-/Reser-</text>
    <text x="384" y="90" font-size="9.5" fill="#eceef5">vierungssystem, Spiel-</text>
    <text x="384" y="105" font-size="9.5" fill="#eceef5">erklärung, Moderation</text>
    <line x1="530" y1="120" x2="550" y2="120" stroke="#5a6079" stroke-width="2" marker-end="url(#afR2)"/>

    <rect x="550" y="20" width="160" height="200" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="630" y="45" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#f87171">ABILITY</text>
    <text x="564" y="75" font-size="9.5" fill="#eceef5">Probeturniere &amp;</text>
    <text x="564" y="90" font-size="9.5" fill="#eceef5">Testphasen vor Go-Live</text>
    <text x="564" y="105" font-size="9.5" fill="#eceef5">(Cross-Training Kap. 5)</text>
    <line x1="710" y1="120" x2="730" y2="120" stroke="#5a6079" stroke-width="2" marker-end="url(#afR2)"/>

    <rect x="730" y="20" width="160" height="200" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="810" y="45" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#4ade80">REINFORCEMENT</text>
    <text x="744" y="75" font-size="9.5" fill="#eceef5">Feedbackrunden &amp;</text>
    <text x="744" y="90" font-size="9.5" fill="#eceef5">KPI-Reviews verstärken</text>
    <text x="744" y="105" font-size="9.5" fill="#eceef5">kontinuierlich</text>
  </svg>`,
    },
    {
      id: 'd22',
      number: 22,
      title: 'Kotter 7-Schritte-Modell (Unternehmensebene)',
      subtitle: 'Verdichtet auf einen Kleinbetrieb — jeder Schritt verweist auf ein früheres Kapitel.',
      bullets: [
        'Dringlichkeit über Motivation statt Angst: "Wir bauen eine Community auf, die auch euch entspanntere, nettere Gäste bringt"',
        'Führungskoalition: technik-/veränderungsoffene Mitarbeitende als Vorbilder und Multiplikatoren',
        'Strategie & Vision: klar kommunizieren — vom Getränkeausschank zur Community-Bar (Fokussierte Differenzierung)',
        'Schritte 4–7: Hindernisse, Quick Wins, Verstetigen, Verankern — jeweils mit Bezug auf ein früheres Kapitel',
        'Merksatz: Kotter ordnet Kapitel 1–5 in eine zeitliche Reihenfolge',
      ],
      exam: [
        'Auf Unternehmensebene ordnet das Kotter-Modell unsere bereits erarbeiteten Kapitel in eine sinnvolle zeitliche Reihenfolge — Dringlichkeit erzeugen wir bewusst über Motivation statt Angst, denn eine entspannte Community-Vision passt nicht zu Drohkulissen.',
        'Schritt 3 verknüpft explizit die generische Strategie: Wir kommunizieren den Wandel vom reinen Getränkeausschank zur Community-Bar mit fokussierter Differenzierung als Kernbotschaft, nicht als abstrakte Unternehmensvision.',
      ],
      explain:
        'Jeder der 7 Schritte greift auf ein zuvor erarbeitetes Kapitel zurück — Kotter ist hier keine Zusatzarbeit, sondern die zeitliche Klammer um alles Vorherige. Wichtig: Dringlichkeit läuft über Motivation, nicht Angst — das passt zur Vision "niemand spielt allein" und würde durch Drohkulissen konterkariert.',
      merksatz: 'Kotter ordnet die Kapitel 1–5 in eine zeitliche Reihenfolge — Motivation statt Angst bei Schritt 1, Schritt 4 bleibt der kritischste (Kap.-4-Klärungen zuerst).',
      svg: `<svg viewBox="0 0 700 620" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="afD2" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,0 L4.5,9 z" fill="#5a6079"/></marker>
    </defs>
    <circle cx="55" cy="45" r="20" fill="#2a1414" stroke="#f87171" stroke-width="2"/><text x="55" y="51" text-anchor="middle" font-size="14" font-weight="bold" fill="#f87171">1</text>
    <rect x="90" y="20" width="580" height="55" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="105" y="40" font-size="11" fill="#eceef5">Dringlichkeit — Motivation statt Angst: "Wir bauen eine Community auf,</text>
    <text x="105" y="55" font-size="11" fill="#eceef5">die auch euch entspanntere, nettere Gäste bringt."</text>
    <line x1="55" y1="65" x2="55" y2="95" stroke="#5a6079" stroke-width="1.5" marker-end="url(#afD2)"/>

    <circle cx="55" cy="120" r="20" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/><text x="55" y="126" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffb020">2</text>
    <rect x="90" y="95" width="580" height="55" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="105" y="120" font-size="11" fill="#eceef5">Führungskoalition — technik-/veränderungsoffene Mitarbeitende als Vorbilder</text>
    <line x1="55" y1="140" x2="55" y2="170" stroke="#5a6079" stroke-width="1.5" marker-end="url(#afD2)"/>

    <circle cx="55" cy="195" r="20" fill="#241a30" stroke="#a78bfa" stroke-width="2"/><text x="55" y="201" text-anchor="middle" font-size="14" font-weight="bold" fill="#a78bfa">3</text>
    <rect x="90" y="170" width="580" height="55" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="105" y="195" font-size="11" fill="#eceef5">Strategie &amp; Vision — vom Getränkeausschank zur Community-Bar (Fokuss. Differenzierung)</text>
    <line x1="55" y1="215" x2="55" y2="245" stroke="#5a6079" stroke-width="1.5" marker-end="url(#afD2)"/>

    <circle cx="55" cy="270" r="20" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/><text x="55" y="276" text-anchor="middle" font-size="14" font-weight="bold" fill="#34d3c4">4</text>
    <rect x="90" y="245" width="580" height="55" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="105" y="270" font-size="11" fill="#eceef5">Hindernisse beseitigen — rechtliche Klärungen aus Kap. 4 vor Vollumsetzung</text>
    <line x1="55" y1="290" x2="55" y2="320" stroke="#5a6079" stroke-width="1.5" marker-end="url(#afD2)"/>

    <circle cx="55" cy="345" r="20" fill="#2a1414" stroke="#f87171" stroke-width="2"/><text x="55" y="351" text-anchor="middle" font-size="14" font-weight="bold" fill="#f87171">5</text>
    <rect x="90" y="320" width="580" height="55" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="105" y="345" font-size="11" fill="#eceef5">Quick Wins sichtbar machen — erstes Testturnier als Erfolg kommunizieren</text>
    <line x1="55" y1="365" x2="55" y2="395" stroke="#5a6079" stroke-width="1.5" marker-end="url(#afD2)"/>

    <circle cx="55" cy="420" r="20" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/><text x="55" y="426" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffb020">6</text>
    <rect x="90" y="395" width="580" height="55" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="105" y="420" font-size="11" fill="#eceef5">Wandel verstetigen — PDCA-Zyklus aus Kap. 3 verhindert Rückfall</text>
    <line x1="55" y1="440" x2="55" y2="470" stroke="#5a6079" stroke-width="1.5" marker-end="url(#afD2)"/>

    <circle cx="55" cy="495" r="20" fill="#122a2b" stroke="#4ade80" stroke-width="2"/><text x="55" y="501" text-anchor="middle" font-size="14" font-weight="bold" fill="#4ade80">7</text>
    <rect x="90" y="470" width="580" height="55" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="105" y="495" font-size="11" fill="#eceef5">Neue Ansätze verankern — Rollen fest in Governance (Kap. 1/5) aufnehmen</text>
  </svg>`,
    },
    {
      id: 'd23',
      number: 23,
      title: 'Berufsbildwandel',
      subtitle: 'Von der Servicekraft zur Hybrid-Gastgeber*in — plus eine neue Rolle.',
      bullets: [
        'Vorher: klassische Servicekraft (Service, Bestellung, Kasse)',
        'Nachher: Hybrid-Gastgeber*in (+ digitale Systeme, Turniermoderation, Qualitätskontrolle)',
        'Neue Rolle: Community-Host/Spielleitung (Brettspiele + Gaming); Schichtleitung wird Dateninterpretations-Rolle',
        'Merksatz: Drei Ebenen wandeln sich gleichzeitig',
      ],
      exam: [
        'Der Wandel betrifft drei Ebenen gleichzeitig: Die Servicekraft entwickelt sich zur Hybrid-Gastgeberin, es entsteht die neue Rolle der Gaming-Koordination, und die Schichtleitung wird zur datengestützten Steuerungsfunktion.',
        'Dieser mehrschichtige Wandel macht deutlich, warum Change Management bei uns ein zentraler Erfolgsfaktor der gesamten Transformation ist, kein Randthema.',
      ],
      explain:
        'Der Wandel betrifft nicht nur die Servicekraft, sondern schafft eine ganz neue Rolle und verändert auch die Führungsebene (Schichtleitung).',
      merksatz: 'Drei Ebenen wandeln sich gleichzeitig — Servicekraft, neue Rolle, Schichtleitung.',
      svg: `<svg viewBox="0 0 700 460" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="afR3" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#5a6079"/></marker>
      <marker id="afD3" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,0 L4.5,9 z" fill="#5a6079"/></marker>
    </defs>
    <rect x="20" y="20" width="280" height="170" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="160" y="45" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#9aa0b4">VORHER</text>
    <text x="35" y="70" font-size="10.5" fill="#eceef5">Klassische Servicekraft:</text>
    <text x="35" y="90" font-size="10.5" fill="#eceef5">Getränke servieren,</text>
    <text x="35" y="108" font-size="10.5" fill="#eceef5">Bestellungen aufnehmen,</text>
    <text x="35" y="126" font-size="10.5" fill="#eceef5">Kassieren</text>

    <line x1="300" y1="105" x2="400" y2="105" stroke="#5a6079" stroke-width="2.5" marker-end="url(#afR3)"/>
    <text x="350" y="95" text-anchor="middle" font-size="10.5" fill="#9aa0b4">Wandel</text>

    <rect x="400" y="20" width="280" height="170" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2.5"/>
    <text x="540" y="45" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#ffb020">NACHHER</text>
    <text x="415" y="70" font-size="10.5" fill="#eceef5">Hybrid-Gastgeber*in:</text>
    <text x="415" y="90" font-size="10.5" fill="#eceef5">+ digitale Systeme (QR/</text>
    <text x="415" y="108" font-size="10.5" fill="#eceef5">Reservierung), + Spielerklärung/</text>
    <text x="415" y="126" font-size="10.5" fill="#eceef5">Turniermoderation, + Qualitäts-</text>
    <text x="415" y="144" font-size="10.5" fill="#eceef5">kontrolle (PDCA-Check)</text>

    <line x1="540" y1="190" x2="540" y2="230" stroke="#5a6079" stroke-width="1.5" marker-end="url(#afD3)"/>

    <rect x="160" y="230" width="380" height="110" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2.5"/>
    <text x="350" y="255" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#a78bfa">NEUE ROLLE</text>
    <text x="350" y="275" text-anchor="middle" font-size="11" fill="#eceef5">Community-Host / Spielleitung</text>
    <text x="175" y="298" font-size="10" fill="#eceef5">Zwischen Eventmanagement und Gastronomie —</text>
    <text x="175" y="315" font-size="10" fill="#eceef5">deckt Brettspiele UND Gaming-Turniere ab</text>

    <rect x="20" y="370" width="660" height="70" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-dasharray="4 3"/>
    <text x="350" y="395" text-anchor="middle" font-size="10.5" fill="#9aa0b4">Auch die Schichtleitung wandelt sich: von reiner Aufsicht</text>
    <text x="350" y="412" text-anchor="middle" font-size="10.5" fill="#9aa0b4">zur Dateninterpretations-Rolle (BSC-KPIs, Auslastung lesen)</text>
  </svg>`,
    },
    {
      id: 'd24',
      number: 24,
      title: 'Konzept zur qualitativen Personalentwicklung',
      subtitle: 'Fünf Bausteine, verankert in der BSC-Lern-&-Entwicklungs-Perspektive.',
      bullets: [
        'Onboarding-Modul, Rotationsprogramm, interne Weiterbildung zur Spielleitung (Brettspiele + Gaming)',
        'Kompetenzmatrix je Mitarbeitendem, Team-Feedbackrunden als Bedarfsermittlung',
        'Operationalisiert den BSC-KPI "Anteil geschulter Mitarbeitender"',
        'Neue Berufsbilder durch Digitalisierung (QR) & Innovationsdruck (Nachahmungsrisiko)',
        'Merksatz: Personalentwicklung operationalisiert den BSC-KPI, behauptet ihn nicht nur',
      ],
      exam: [
        "Unser Personalentwicklungskonzept besteht aus fünf Bausteinen, die gemeinsam den BSC-Kennzahl 'Anteil geschulter Mitarbeitender' tatsächlich mit Leben füllen, statt ihn nur zu behaupten.",
        'Besonders die interne Weiterbildung zur Spielleitung schafft echte Aufstiegsperspektiven und wirkt damit gezielt dem in der Risikoanalyse benannten Fluktuationsrisiko entgegen — gleichzeitig ist sie unsere Antwort auf das Nachahmungsrisiko: gut ausgebildete Spielleitung ist schwerer zu kopieren als das reine Konzept.',
      ],
      explain:
        'Kein Baustein ist neu erfunden — alle fünf greifen auf bereits etablierte Strukturen zurück (Kapitel 1, 2, 5) und machen aus dem BSC-KPI ein konkretes Programm. Die neuen Berufsbilder entstehen aus zwei Treibern gleichzeitig: der Digitalisierung durch das QR-System und dem Innovationsdruck durch das Nachahmungsrisiko aus der Branchenanalyse.',
      merksatz: 'Personalentwicklung operationalisiert den BSC-KPI aus Kapitel 2 — und macht die Spielleitung zum schwer kopierbaren Kern gegen das Nachahmungsrisiko.',
      svg: `<svg viewBox="0 0 760 620" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrIn3" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 z" fill="#5a6079"/>
      </marker>
    </defs>
    <circle cx="380" cy="310" r="90" fill="#1b1e2b" stroke="#4ade80" stroke-width="2.5"/>
    <text x="380" y="298" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#4ade80">PERSONAL-</text>
    <text x="380" y="314" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#4ade80">ENTWICKLUNG</text>
    <text x="380" y="332" text-anchor="middle" font-size="9" fill="#eceef5">→ BSC-KPI "Anteil</text>
    <text x="380" y="345" text-anchor="middle" font-size="9" fill="#eceef5">geschulter MA" (Kap. 2)</text>

    <rect x="270" y="10" width="220" height="95" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="380" y="33" text-anchor="middle" font-size="11" font-weight="bold" fill="#34d3c4">ONBOARDING-MODUL</text>
    <text x="380" y="55" text-anchor="middle" font-size="10" fill="#eceef5">Digitale Prozesse:</text>
    <text x="380" y="70" text-anchor="middle" font-size="10" fill="#eceef5">QR-System, Reservierung</text>
    <line x1="380" y1="105" x2="380" y2="222" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn3)"/>

    <rect x="530" y="130" width="220" height="95" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="640" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#ffb020">ROTATIONSPROGRAMM</text>
    <text x="545" y="172" text-anchor="middle" font-size="10" fill="#eceef5">Mo–Mi ↔ Do–So,</text>
    <text x="545" y="187" text-anchor="middle" font-size="10" fill="#eceef5">aus Cross-Training (Kap. 5)</text>
    <line x1="530" y1="200" x2="450" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn3)"/>

    <rect x="530" y="390" width="220" height="100" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="640" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#a78bfa">INTERNE WEITERBILDUNG</text>
    <text x="545" y="432" text-anchor="middle" font-size="10" fill="#eceef5">Zur Spielleitung (Brett-</text>
    <text x="545" y="447" text-anchor="middle" font-size="10" fill="#eceef5">spiele + Gaming) — Aufstieg</text>
    <text x="545" y="462" text-anchor="middle" font-size="10" fill="#eceef5">statt nur Neueinstellung</text>
    <line x1="530" y1="420" x2="450" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn3)"/>

    <rect x="10" y="390" width="220" height="100" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="120" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">KOMPETENZMATRIX</text>
    <text x="25" y="432" text-anchor="middle" font-size="10" fill="#eceef5">Service/Technik/</text>
    <text x="25" y="447" text-anchor="middle" font-size="10" fill="#eceef5">Moderation/Jugendschutz</text>
    <text x="25" y="462" text-anchor="middle" font-size="10" fill="#eceef5">je Mitarbeitendem</text>
    <line x1="230" y1="420" x2="310" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn3)"/>

    <rect x="10" y="130" width="220" height="95" rx="10" fill="#1b1e2b" stroke="#eceef5" stroke-width="2"/>
    <text x="120" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#eceef5">TEAM-FEEDBACKRUNDEN</text>
    <text x="25" y="172" text-anchor="middle" font-size="10" fill="#eceef5">Aus Kap. 1 — ermitteln</text>
    <text x="25" y="187" text-anchor="middle" font-size="10" fill="#eceef5">laufend Weiterbildungsbedarf</text>
    <line x1="230" y1="200" x2="310" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn3)"/>
  </svg>`,
    },
  ],
}
