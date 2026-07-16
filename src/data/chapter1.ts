import type { Chapter } from './types'

export const chapter1: Chapter = {
  id: 'kap1',
  number: 1,
  title: 'Normatives Management',
  short: 'Normativ',
  color: 'purple',
  diagrams: [
    {
      id: 'd1',
      number: 1,
      title: 'Leitbild → Vision → Mission',
      subtitle: 'Das Fundament trägt die Mission, die Mission trägt die Vision.',
      bullets: [
        'Leitbild (Werte) bildet das Fundament, trägt die Mission',
        'Mission übersetzt Werte in den Zwei-Rhythmen-Betrieb (Mo–Mi / Do–So)',
        'Vision ist das komprimierte Zukunftsbild daraus',
        'Merksatz: Werte begründen die Mission, die Mission begründet die Vision – nicht umgekehrt',
      ],
      exam: [
        'Unser Leitbild bildet das normative Fundament von Runde 2: Werte wie Gleichwertigkeit aller Gäste und verantwortungsvoller Ausschank leiten sich direkt daraus ab.',
        'Darauf aufbauend beschreibt die Mission den konkreten Zwei-Rhythmen-Betrieb, während die Vision als langfristiges Zukunftsbild alle strategischen Entscheidungen leitet.',
      ],
      explain:
        'Das <b>Leitbild</b> liefert die Werte, an denen jede Einzelentscheidung gemessen wird (breite Basis). Die <b>Mission</b> übersetzt diese Werte in den konkreten Zwei-Rhythmen-Betrieb. Die <b>Vision</b> ist das komprimierte, einprägsame Zukunftsbild, das aus beidem folgt.',
      merksatz: 'Werte begründen die Mission, die Mission begründet die Vision — nicht umgekehrt.',
      svg: `<svg viewBox="0 0 700 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrUp" markerWidth="10" markerHeight="10" refX="5" refY="9" orient="auto">
        <path d="M0,9 L5,0 L10,9 z" fill="var(--amber)"/>
      </marker>
    </defs>
    <rect x="200" y="20" width="300" height="80" rx="12" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="350" y="45" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffb020">VISION (Zukunftsbild)</text>
    <text x="350" y="68" text-anchor="middle" font-size="12" fill="#eceef5">"Der Ort in Steglitz, an dem</text>
    <text x="350" y="85" text-anchor="middle" font-size="12" fill="#eceef5">Generationen selbstverständlich gemeinsam spielen."</text>

    <rect x="120" y="135" width="460" height="90" rx="12" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="350" y="158" text-anchor="middle" font-size="14" font-weight="bold" fill="#34d3c4">MISSION (konkreter Auftrag)</text>
    <text x="350" y="180" text-anchor="middle" font-size="12" fill="#eceef5">Mo–Mi: Bewahrung der Stammkundschaft (Old School)</text>
    <text x="350" y="198" text-anchor="middle" font-size="12" fill="#eceef5">Do–So: Neukundengewinnung über Gaming/Turniere —</text>
    <text x="350" y="214" text-anchor="middle" font-size="12" fill="#eceef5">getragen von Verweildauer &amp; Verzehr</text>

    <rect x="40" y="260" width="620" height="120" rx="12" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="350" y="284" text-anchor="middle" font-size="14" font-weight="bold" fill="#a78bfa">LEITBILD / WERTE (Fundament)</text>
    <text x="350" y="308" text-anchor="middle" font-size="11.5" fill="#eceef5">Gleichwertigkeit aller Gäste (auch Nicht-Trinker) · Nachbarschaftsort gegen Vereinzelung</text>
    <text x="350" y="326" text-anchor="middle" font-size="11.5" fill="#eceef5">Verantwortungsvoller Ausschank &amp; Jugendschutz · Faire, transparente Turnierregeln</text>
    <text x="350" y="344" text-anchor="middle" font-size="11.5" fill="#eceef5">Unabhängigkeit von Lieferanten · Rücksicht auf die Nachbarschaft</text>

    <line x1="30" y1="370" x2="30" y2="30" stroke="#ffb020" stroke-width="2" marker-end="url(#arrUp)"/>
    <text x="18" y="200" font-size="11" fill="#ffb020" transform="rotate(-90 18 200)" text-anchor="middle">baut aufeinander auf</text>
  </svg>`,
    },
    {
      id: 'd2',
      number: 2,
      title: 'Stakeholder Macht-Interesse-Matrix (Mendelow)',
      subtitle: 'Begründung für den gewählten Stakeholderansatz.',
      bullets: [
        'Mitarbeitende, Stammkunden, neue Zielgruppe liegen bei "eng einbinden"',
        'Vermieter/Ordnungsamt: hohe Macht, geringes Interesse → zufriedenstellen',
        'Begründet die Wahl des Stakeholder- statt Shareholderansatzes',
        'Merksatz: Je mehr Stakeholder oben rechts liegen, desto zwingender der Stakeholderansatz',
      ],
      exam: [
        "Wir haben uns bewusst für den Stakeholder- statt den Shareholderansatz entschieden, weil der Erfolg der Transformation direkt davon abhängt, ob Mitarbeitende, Stammkunden und die neue Zielgruppe mitgenommen werden.",
        "Die Mendelow-Matrix zeigt, dass drei zentrale Gruppen im Quadranten 'eng einbinden' liegen, was eine kontinuierliche, aktive Einbindung statt einseitiger Kommunikation erfordert.",
      ],
      explain:
        'Mitarbeitende, Stammkunden und neue Zielgruppe liegen im Quadranten <b>"eng einbinden"</b> — genau diese Konstellation begründet, warum Runde 2 einen <b>Stakeholder-</b> statt Shareholderansatz braucht: Erfolg hängt direkt davon ab, ob diese Gruppen mitgenommen werden.',
      merksatz: 'Je mehr Stakeholder oben rechts liegen, desto zwingender der Stakeholderansatz.',
      svg: `<svg viewBox="0 0 640 620" xmlns="http://www.w3.org/2000/svg">
    <rect x="80" y="40" width="250" height="250" fill="#241a30" opacity="0.55"/>
    <rect x="330" y="40" width="250" height="250" fill="#3a2a12" opacity="0.55"/>
    <rect x="80" y="290" width="250" height="250" fill="#141824" opacity="0.55"/>
    <rect x="330" y="290" width="250" height="250" fill="#122a2b" opacity="0.55"/>

    <text x="205" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#a78bfa">ZUFRIEDENSTELLEN</text>
    <text x="455" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffb020">ENG EINBINDEN</text>
    <text x="205" y="560" text-anchor="middle" font-size="12" font-weight="bold" fill="#7d8296">BEOBACHTEN</text>
    <text x="455" y="560" text-anchor="middle" font-size="12" font-weight="bold" fill="#34d3c4">INFORMIERT HALTEN</text>

    <line x1="80" y1="40" x2="80" y2="540" stroke="#5a6079" stroke-width="1.5"/>
    <line x1="80" y1="540" x2="580" y2="540" stroke="#5a6079" stroke-width="1.5"/>
    <text x="330" y="580" text-anchor="middle" font-size="13" fill="#9aa0b4">Interesse →</text>
    <text x="30" y="290" text-anchor="middle" font-size="13" fill="#9aa0b4" transform="rotate(-90 30 290)">Macht →</text>

    <circle cx="500" cy="90" r="8" fill="#ffb020"/><text x="512" y="94" font-size="11.5" fill="#eceef5">Mitarbeitende</text>
    <circle cx="480" cy="150" r="8" fill="#ffb020"/><text x="356" y="154" font-size="11.5" fill="#eceef5">Neue junge Zielgruppe</text>
    <circle cx="470" cy="210" r="8" fill="#ffb020"/><text x="356" y="214" font-size="11.5" fill="#eceef5">Stammkunden</text>

    <circle cx="150" cy="90" r="8" fill="#a78bfa"/><text x="88" y="85" font-size="11.5" fill="#eceef5">Ordnungsamt/Kommune</text>
    <circle cx="170" cy="150" r="8" fill="#a78bfa"/><text x="88" y="145" font-size="11.5" fill="#eceef5">Vermieter</text>

    <circle cx="330" cy="290" r="8" fill="#eceef5"/><text x="342" y="285" font-size="11.5" fill="#eceef5">Getränkepartner / Nachbarschaft</text>

    <circle cx="180" cy="470" r="8" fill="#7d8296"/><text x="118" y="495" font-size="11.5" fill="#eceef5">Wettbewerber (LVL, GameState…)</text>
  </svg>`,
    },
    {
      id: 'd3',
      number: 3,
      title: 'Vereinfachtes Corporate-Governance-Modell',
      subtitle: 'Schlank statt formal — passend zur Betriebsgröße.',
      bullets: [
        'Inhaberteam: Strategie, Investitionen, Lieferantenverträge',
        'Schichtleitung je Modus: operative Entscheidungsbefugnis',
        'Lieferanten bewusst nicht-exklusiv (Unabhängigkeit als Prinzip)',
        'Merksatz: Flache Hierarchie + klare Entscheidungsregeln statt formaler Gremien',
      ],
      exam: [
        'Unser Governance-Modell bleibt bewusst schlank: Das Inhaberteam trifft strategische Entscheidungen und Investitionen nach dem Vier-Augen-Prinzip, während die Schichtleitungen operative Entscheidungsbefugnis besitzen.',
        'Diese Struktur ist praktikabel für einen Kleinbetrieb, weil sie schnelle Reaktionen ermöglicht, ohne die strategische Kontrolle zu verlieren.',
      ],
      explain:
        'Statt eines formalen Aufsichtsgremiums nutzt Runde 2 klare Rollen entlang der zwei Betriebsmodi. Entscheidend: Investitionsentscheidungen bleiben zentral im Inhaberteam, der Tagesbetrieb ist dezentral organisiert.',
      merksatz: 'Flache Hierarchie + klare Entscheidungsregeln statt formaler Governance-Gremien.',
      svg: `<svg viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrDown" markerWidth="10" markerHeight="10" refX="5" refY="1" orient="auto">
        <path d="M0,0 L10,0 L5,9 z" fill="#5a6079"/>
      </marker>
    </defs>
    <rect x="200" y="20" width="300" height="70" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="350" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">INHABERTEAM</text>
    <text x="350" y="66" text-anchor="middle" font-size="11" fill="#eceef5">Strategie · Investitionen · Lieferantenverträge</text>

    <line x1="280" y1="90" x2="190" y2="140" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown)"/>
    <line x1="420" y1="90" x2="510" y2="140" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown)"/>

    <rect x="60" y="140" width="260" height="70" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="190" y="168" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#34d3c4">Schichtleitung Mo–Mi</text>
    <text x="190" y="186" text-anchor="middle" font-size="11" fill="#eceef5">Old-School-Betrieb</text>

    <rect x="380" y="140" width="260" height="70" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="510" y="168" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#ffb020">Schichtleitung Do–So</text>
    <text x="510" y="186" text-anchor="middle" font-size="11" fill="#eceef5">Turnier-/Gaming-Betrieb</text>

    <line x1="190" y1="210" x2="190" y2="250" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown)"/>
    <line x1="510" y1="210" x2="510" y2="250" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrDown)"/>

    <rect x="60" y="250" width="260" height="60" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="190" y="285" text-anchor="middle" font-size="11.5" fill="#eceef5">Service-Team</text>

    <rect x="380" y="250" width="260" height="60" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="510" y="278" text-anchor="middle" font-size="11.5" fill="#eceef5">Service-Team +</text>
    <text x="510" y="294" text-anchor="middle" font-size="11.5" fill="#eceef5">Turnier-Moderation</text>

    <rect x="20" y="340" width="660" height="60" rx="8" fill="#1b1e2b" stroke="#2c3146" stroke-dasharray="4 3"/>
    <text x="350" y="362" text-anchor="middle" font-size="11.5" fill="#9aa0b4">Feste Ansprechperson Nachbarschaft · Investitionen &gt; Schwellenwert nur gemeinsam im Inhaberteam</text>
    <text x="350" y="380" text-anchor="middle" font-size="11.5" fill="#9aa0b4">Lieferanten bewusst nicht-exklusiv (Governance-Prinzip: Unabhängigkeit statt Bindung)</text>
  </svg>`,
    },
  ],
}
