import type { Chapter } from './types'

export const chapter2: Chapter = {
  id: 'kap2',
  number: 2,
  title: 'Strategisches Management',
  short: 'Strategisch',
  color: 'amber',
  diagrams: [
    {
      id: 'd4',
      number: 4,
      title: 'Porter’s Five Forces — Community-Spielebar-Nische',
      subtitle: 'Branchenstrukturanalyse für Runde 2 (Brettspiele + Gaming) in Deutschland.',
      bullets: [
        'Neue Anbieter: HOCH für einfache Brettspiel-Cafés (leicht kopierbar) — Kombination mit Gaming + Lizenzpflicht erhöht die reale Eintrittshürde',
        'Substitute: HOCH (normale Bar/Café, privates Spielen zuhause — Brettspiele UND Gaming/Streaming)',
        'Abnehmermacht GERING (wenig Kombi-Anbieter), Lieferantenmacht GERING–MODERAT (austauschbare Großhändler & Spieleläden)',
        'Merksatz: Branchenattraktivität moderat-gemischt — leichter Markteintritt zwingt zu aktiver Differenzierung',
      ],
      exam: [
        'Die Branchenstrukturanalyse zeigt eine moderat-gemischte Attraktivität: Ein einfaches Brettspiel-Konzept ist mit geringen Kosten leicht kopierbar, doch die volle Kombination aus Brettspielen, Gaming-Turnieren, Lizenzen und Community ist deutlich schwerer nachzuahmen.',
        'Weil sowohl neue Anbieter als auch Substitute hoch sind, zwingt uns die Branchenstruktur zu aktivem Aufbau von Differenzierung, statt uns auf einen geschützten Markt zu verlassen — genau das leistet unser Community-System.',
      ],
      explain:
        'Vier der fünf Kräfte sprechen für einen relativ offenen, wettbewerbsintensiven Markt — nur die Kombination aus Brettspielen, Gaming-Hardware, Lizenzpflicht und Community-Aufbau schafft eine reale, schwerer kopierbare Eintrittshürde. Genau das begründet die gewählte fokussierte Differenzierung (siehe nächstes Diagramm).',
      merksatz:
        'Leichter Markteintritt (hohe neue Anbieter, hohe Substitute) zwingt zu aktivem Aufbau von Differenzierung — nicht die Branche, sondern die Kombination aus Angeboten schützt Runde 2.',
      svg: `<svg viewBox="0 0 760 620" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrIn" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 z" fill="#5a6079"/>
      </marker>
    </defs>
    <circle cx="380" cy="310" r="85" fill="#1b1e2b" stroke="#ffb020" stroke-width="2.5"/>
    <text x="380" y="300" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#ffb020">RUNDE 2</text>
    <text x="380" y="318" text-anchor="middle" font-size="10.5" fill="#eceef5">Community-</text>
    <text x="380" y="333" text-anchor="middle" font-size="10.5" fill="#eceef5">Spielebar-Nische</text>

    <rect x="270" y="10" width="220" height="95" rx="10" fill="#3a2a12" stroke="#fbbf24" stroke-width="2"/>
    <text x="380" y="32" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">RIVALITÄT BESTEHENDER</text>
    <text x="380" y="47" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">WETTBEWERBER — MODERAT</text>
    <text x="380" y="66" text-anchor="middle" font-size="10" fill="#eceef5">Nischenformat regional noch</text>
    <text x="380" y="80" text-anchor="middle" font-size="10" fill="#eceef5">nicht überall gesättigt, aber</text>
    <text x="380" y="94" text-anchor="middle" font-size="10" fill="#eceef5">wachsende Zahl an Kombi-Bars</text>
    <line x1="380" y1="105" x2="380" y2="228" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="530" y="130" width="215" height="95" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="637" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">NEUE WETTBEWERBER</text>
    <text x="637" y="167" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">— HOCH</text>
    <text x="637" y="186" text-anchor="middle" font-size="10" fill="#eceef5">Reines Brettspiel-Café leicht</text>
    <text x="637" y="200" text-anchor="middle" font-size="10" fill="#eceef5">kopierbar — Kombi mit Gaming +</text>
    <text x="637" y="214" text-anchor="middle" font-size="10" fill="#eceef5">Lizenzpflicht erhöht Hürde</text>
    <line x1="530" y1="200" x2="450" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="530" y="390" width="215" height="95" rx="10" fill="#3a2a12" stroke="#fbbf24" stroke-width="2"/>
    <text x="637" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">LIEFERANTENMACHT</text>
    <text x="637" y="427" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">— GERING–MODERAT</text>
    <text x="637" y="446" text-anchor="middle" font-size="10" fill="#eceef5">Austauschbare Getränke-</text>
    <text x="637" y="460" text-anchor="middle" font-size="10" fill="#eceef5">Großhändler UND Spieleläden —</text>
    <text x="637" y="474" text-anchor="middle" font-size="10" fill="#eceef5">kein Exklusivvertrag nötig</text>
    <line x1="530" y1="420" x2="450" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="15" y="390" width="215" height="95" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="122" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#4ade80">ABNEHMERMACHT</text>
    <text x="122" y="427" text-anchor="middle" font-size="11" font-weight="bold" fill="#4ade80">— GERING</text>
    <text x="122" y="446" text-anchor="middle" font-size="10" fill="#eceef5">Wenig vergleichbare Kombi-</text>
    <text x="122" y="460" text-anchor="middle" font-size="10" fill="#eceef5">Anbieter — preisdiszipliniert</text>
    <text x="122" y="474" text-anchor="middle" font-size="10" fill="#eceef5">bleiben trotz wechselfreudiger Gen Z</text>
    <line x1="230" y1="420" x2="310" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="15" y="130" width="215" height="95" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="122" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">SUBSTITUTE</text>
    <text x="122" y="167" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">— HOCH</text>
    <text x="122" y="186" text-anchor="middle" font-size="10" fill="#eceef5">Normale Bar/Café, privates</text>
    <text x="122" y="200" text-anchor="middle" font-size="10" fill="#eceef5">Spielen zuhause — sowohl</text>
    <text x="122" y="214" text-anchor="middle" font-size="10" fill="#eceef5">Brettspiele als auch Gaming/Streaming</text>
    <line x1="230" y1="200" x2="310" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>
  </svg>`,
    },
    {
      id: 'd4b',
      number: 5,
      title: 'Generische Wettbewerbsstrategie',
      subtitle: 'Kostenführerschaft vs. Differenzierung × breiter Markt vs. Nische — die Brücke zu Ansoff.',
      bullets: [
        'Vier Grundstrategien: Kostenführerschaft/Differenzierung × breiter Markt/Nische',
        'GEWÄHLT: Fokussierte Differenzierung — lokale Nische Steglitz + Community statt Masse',
        'Begründet direkt aus Porter: leichter Markteintritt erzwingt Differenzierung, nicht Kostenführerschaft',
        'Merksatz: Die generische Strategie verbindet Branchenanalyse und Wachstumsrichtung (Ansoff)',
      ],
      exam: [
        'Wir verfolgen bewusst eine fokussierte Differenzierungsstrategie: keine breite Marktabdeckung, sondern eine klar definierte lokale Nische in Steglitz mit einem einzigartigen Community- und Spielkonzept.',
        'Diese Wahl folgt direkt aus der Branchenstrukturanalyse — bei niedrigen Eintrittsbarrieren wäre Kostenführerschaft im breiten Markt kaum verteidigbar, während eine fokussierte Differenzierung schwerer kopierbar ist.',
      ],
      explain:
        'Die generische Wettbewerbsstrategie ordnet die Branchenanalyse in eine konkrete Positionierung ein: Weil Porter zeigt, dass der Markteintritt leicht ist, wählt Runde 2 bewusst die Nische statt des breiten Marktes — und Differenzierung statt Kostenführerschaft, weil das System aus Community, Spielevielfalt und Buchbarkeit nicht einzeln kopierbar ist.',
      merksatz:
        'Fokussierte Differenzierung: lokale Nische Steglitz + Community-System — nicht einzeln kopierbar, im Gegensatz zu reiner Kostenführerschaft im breiten Markt.',
      svg: `<svg viewBox="0 0 700 400" xmlns="http://www.w3.org/2000/svg">
    <text x="230" y="30" text-anchor="middle" font-size="12.5" fill="#9aa0b4">Kostenführerschaft</text>
    <text x="530" y="30" text-anchor="middle" font-size="12.5" fill="#9aa0b4">Differenzierung</text>
    <text x="40" y="120" text-anchor="middle" font-size="12.5" fill="#9aa0b4" transform="rotate(-90 40 120)">Breiter Markt</text>
    <text x="40" y="280" text-anchor="middle" font-size="12.5" fill="#9aa0b4" transform="rotate(-90 40 280)">Nische / Fokus</text>

    <rect x="80" y="50" width="300" height="140" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="230" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#7d8296">Kostenführerschaft</text>
    <text x="230" y="142" text-anchor="middle" font-size="10.5" fill="#7d8296">(nicht praktikabel im</text>
    <text x="230" y="158" text-anchor="middle" font-size="10.5" fill="#7d8296">Kleinbetrieb ohne Skaleneffekte)</text>

    <rect x="380" y="50" width="300" height="140" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="530" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#7d8296">Differenzierung</text>
    <text x="530" y="142" text-anchor="middle" font-size="10.5" fill="#7d8296">(breiter Markt — zu unspezifisch</text>
    <text x="530" y="158" text-anchor="middle" font-size="10.5" fill="#7d8296">für lokalen Kleinbetrieb)</text>

    <rect x="80" y="190" width="300" height="180" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="230" y="278" text-anchor="middle" font-size="13" font-weight="bold" fill="#7d8296">Kostenfokus</text>
    <text x="230" y="298" text-anchor="middle" font-size="10.5" fill="#7d8296">(Nische über Preis —</text>
    <text x="230" y="314" text-anchor="middle" font-size="10.5" fill="#7d8296">im Gastro-Kostendruck riskant)</text>

    <rect x="380" y="190" width="300" height="180" rx="12" fill="#3a2a12" stroke="#ffb020" stroke-width="3"/>
    <text x="530" y="255" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">GEWÄHLT:</text>
    <text x="530" y="277" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">Fokussierte Differenzierung</text>
    <text x="530" y="302" text-anchor="middle" font-size="10.5" fill="#eceef5">Lokale Nische Steglitz +</text>
    <text x="530" y="319" text-anchor="middle" font-size="10.5" fill="#eceef5">Community-System (Brettspiele</text>
    <text x="530" y="336" text-anchor="middle" font-size="10.5" fill="#eceef5">+ Gaming), nicht kopierbar</text>
  </svg>`,
    },
    {
      id: 'd5',
      number: 6,
      title: 'PESTEL-Analyse',
      subtitle: 'Board Games & Gaming zusammen betrachtet, mit realen Kennzahlen.',
      bullets: [
        'Social + Technological = Rückenwind (Einsamkeitstrend/Brettspielboom + QR-Digitalisierung)',
        'Political + Economic = gemischt (Förderprogramm vs. Mindestlohn/Gastro-Kostendruck)',
        'Legal: zwei getrennte Risiken — Glücksspielrecht bei Turnieren (gelöst über Skill Games) UND Lizenzpflicht Videospielwiedergabe',
        'Merksatz: S+T Rückenwind, P+E gemischt, Legal doppelt zu prüfen',
      ],
      exam: [
        'Die PESTEL-Analyse zeigt Rückenwind aus Gesellschaft und Technologie: Der Brettspielmarkt wächst um 22%, gleichzeitig sinkt der Alkoholkonsum junger Menschen, was unser alkoholfreies Zusatzangebot stützt.',
        'Rechtlich müssen wir zwei Punkte im Blick behalten: Die Glücksspielrecht-Frage bei Turnieren lösen wir durch Skill-Games-Regeln mit Sachpreisen statt Bargeld, für öffentlich gespielte Videospiele bleibt zusätzlich die Lizenzpflicht relevant.',
      ],
      explain:
        'Social und Technological wirken klar als <b>Rückenwind</b> — sowohl für die Brettspiel- als auch die Gaming-Seite. Political und Economic sind gemischt: Förderprogramme helfen, doch steigender Mindestlohn und Branchenkrise belasten. Legal verlangt doppelte Sorgfalt: Turniere generell (Glücksspielrecht) und Videospiel-Wiedergabe im Speziellen (Lizenzpflicht).',
      merksatz:
        'S+T = Rückenwind, P+E = gemischt, Legal = zwei getrennte Risiken (Glücksspielrecht bei allen Turnieren, Lizenzpflicht bei Videospielen).',
      svg: `<svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="280" height="200" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="155" y="40" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">POLITICAL</text>
    <text x="30" y="65" font-size="10.5" fill="#eceef5">• Förderprogramm "Sozialer</text>
    <text x="30" y="79" font-size="10.5" fill="#eceef5">  Zusammenhalt" Berlin (Zuschuss)</text>
    <text x="30" y="103" font-size="10.5" fill="#eceef5">• Jugendschutz bei gemischtem</text>
    <text x="30" y="117" font-size="10.5" fill="#eceef5">  Publikum (Alkohol + Turniere)</text>

    <rect x="310" y="15" width="280" height="200" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="450" y="40" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">ECONOMIC</text>
    <text x="325" y="65" font-size="10.5" fill="#eceef5">• Brettspielmarkt +22% (2025)</text>
    <text x="325" y="79" font-size="10.5" fill="#eceef5">  — starker Nachfragetreiber</text>
    <text x="325" y="103" font-size="10.5" fill="#eceef5">• Games-Markt DE 9,4 Mrd. €,</text>
    <text x="325" y="117" font-size="10.5" fill="#eceef5">  Konsolen +26% (Switch 2)</text>
    <text x="325" y="141" font-size="10.5" fill="#eceef5">• Gastro-Kostendruck: ~2.900</text>
    <text x="325" y="155" font-size="10.5" fill="#eceef5">  Insolvenzen 2025 (DEHOGA)</text>

    <rect x="605" y="15" width="280" height="200" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="745" y="40" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">SOCIAL</text>
    <text x="620" y="65" font-size="10.5" fill="#eceef5">• Einsamkeit: 19% vs. 14% vor</text>
    <text x="620" y="79" font-size="10.5" fill="#eceef5">  Pandemie — Bedarf an "3. Orten"</text>
    <text x="620" y="103" font-size="10.5" fill="#eceef5">• Sinkender Alkoholkonsum junger</text>
    <text x="620" y="117" font-size="10.5" fill="#eceef5">  Menschen (BZgA) stützt Alkoholfreies</text>

    <rect x="15" y="240" width="280" height="200" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="155" y="265" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">TECHNOLOGICAL</text>
    <text x="30" y="290" font-size="10.5" fill="#eceef5">• QR-Buchung senkt</text>
    <text x="30" y="304" font-size="10.5" fill="#eceef5">  Personalaufwand</text>
    <text x="30" y="328" font-size="10.5" fill="#eceef5">• Digitale Bestenlisten/Social</text>
    <text x="30" y="342" font-size="10.5" fill="#eceef5">  Media für Community-Bindung</text>

    <rect x="310" y="240" width="280" height="200" rx="10" fill="#1b1e2b" stroke="#4ade80" stroke-width="2"/>
    <text x="450" y="265" text-anchor="middle" font-size="13" font-weight="bold" fill="#4ade80">ENVIRONMENTAL</text>
    <text x="325" y="290" font-size="10.5" fill="#eceef5">• Kein Küchenbetrieb → Energie-</text>
    <text x="325" y="304" font-size="10.5" fill="#eceef5">  vorteil ggü. Restaurant</text>
    <text x="325" y="328" font-size="10.5" fill="#eceef5">• Mehrweg/Glasflaschen, langlebige</text>
    <text x="325" y="342" font-size="10.5" fill="#eceef5">  Spiele = wenig Abfall</text>
    <text x="325" y="366" font-size="10.5" fill="#eceef5">• Gegenläufig: Konsolen-Stromverbrauch</text>

    <rect x="605" y="240" width="280" height="200" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="745" y="265" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">LEGAL</text>
    <text x="620" y="290" font-size="10.5" fill="#eceef5">• Mindestlohn 2026: 13,90€,</text>
    <text x="620" y="304" font-size="10.5" fill="#eceef5">  2027: 14,60€ → Personalkosten↑</text>
    <text x="620" y="328" font-size="10.5" fill="#eceef5">• Turniere: Skill- statt Glücksspiel</text>
    <text x="620" y="342" font-size="10.5" fill="#eceef5">  + Sachpreise = kein Glücksspielrecht</text>
    <text x="620" y="366" font-size="10.5" fill="#eceef5">• Lizenzpflicht bei Videospielwiedergabe</text>
  </svg>`,
    },
    {
      id: 'd6',
      number: 7,
      title: 'Ansoff-Matrix — Diversifikation über zwei Hebel',
      subtitle: 'Horizontale Diversifikation (Kneipe → Community-Spielebar), umgesetzt über Produkt- UND Marktentwicklung.',
      bullets: [
        'Übergeordnet: horizontale Diversifikation — aus der Kneipe wird eine Community-/Spielebar (neues Produkt)',
        'Umgesetzt über zwei Hebel: Mo–Mi Produktentwicklung (bestehende Kunden), Do–So Marktentwicklung (neue Zielgruppe)',
        'Reine Marktdurchdringung wäre zu wenig — echte Neuerfindung des Angebots nötig',
        'Merksatz: Diversifikation ist die Wachstumsrichtung, Produkt-/Marktentwicklung sind die Umsetzungshebel',
      ],
      exam: [
        'Strategisch handelt es sich um eine horizontale Diversifikation: Aus der klassischen Kneipe wird eine Community-/Spielebar — ein Angebot, das es vorher so nicht gab.',
        'Operativ setzen wir diese Diversifikation über zwei Ansoff-Hebel gleichzeitig um: Produktentwicklung unter der Woche für die bestehende Stammkundschaft, Marktentwicklung am Wochenende für eine neue Zielgruppe.',
      ],
      explain:
        'Anders als eine reine Marktdurchdringung reicht hier nicht "mehr vom Gleichen" — die Transformation zur Community-/Spielebar ist eine echte horizontale Diversifikation. Damit das Risiko trotzdem beherrschbar bleibt, wird sie nicht als ein großer Sprung, sondern über zwei vertraute Ansoff-Hebel umgesetzt: Produktentwicklung (Mo–Mi) und Marktentwicklung (Do–So).',
      merksatz:
        'Diversifikation (Kneipe→Spielebar) ist die Wachstumsrichtung — realisiert über zwei Hebel: Produktentwicklung (Mo–Mi) UND Marktentwicklung (Do–So), nicht über einen riskanteren dritten Sprung.',
      svg: `<svg viewBox="0 0 700 560" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrAnsoff" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#ffb020"/></marker>
    </defs>
    <text x="230" y="30" text-anchor="middle" font-size="12.5" fill="#9aa0b4">Bestehendes Produkt</text>
    <text x="530" y="30" text-anchor="middle" font-size="12.5" fill="#9aa0b4">Neues Produkt</text>
    <text x="40" y="180" text-anchor="middle" font-size="12.5" fill="#9aa0b4" transform="rotate(-90 40 180)">Bestehender Markt</text>
    <text x="40" y="440" text-anchor="middle" font-size="12.5" fill="#9aa0b4" transform="rotate(-90 40 440)">Neuer Markt</text>

    <rect x="80" y="50" width="300" height="230" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="230" y="150" text-anchor="middle" font-size="13" font-weight="bold" fill="#7d8296">Marktdurchdringung</text>
    <text x="230" y="170" text-anchor="middle" font-size="10.5" fill="#7d8296">(nicht gewählt — reicht nicht</text>
    <text x="230" y="184" text-anchor="middle" font-size="10.5" fill="#7d8296">für Diversifikationsziel)</text>

    <rect x="380" y="50" width="300" height="230" fill="#122a2b" stroke="#34d3c4" stroke-width="2.5"/>
    <text x="530" y="130" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">Produktentwicklung</text>
    <text x="530" y="152" text-anchor="middle" font-size="10.5" fill="#eceef5">HEBEL 1 (Mo–Mi)</text>
    <text x="530" y="174" text-anchor="middle" font-size="10.5" fill="#eceef5">Old-School-Events für</text>
    <text x="530" y="190" text-anchor="middle" font-size="10.5" fill="#eceef5">bestehende Stammkunden</text>
    <line x1="530" y1="272" x2="530" y2="288" stroke="#ffb020" stroke-width="2.5" marker-end="url(#arrAnsoff)"/>

    <rect x="80" y="280" width="300" height="230" fill="#3a2a12" stroke="#ffb020" stroke-width="2.5"/>
    <text x="230" y="360" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">Marktentwicklung</text>
    <text x="230" y="382" text-anchor="middle" font-size="10.5" fill="#eceef5">HEBEL 2 (Do–So)</text>
    <text x="230" y="404" text-anchor="middle" font-size="10.5" fill="#eceef5">Neue Zielgruppe für</text>
    <text x="230" y="420" text-anchor="middle" font-size="10.5" fill="#eceef5">Brettspiel-/Gaming-Angebot</text>
    <line x1="372" y1="395" x2="388" y2="395" stroke="#ffb020" stroke-width="2.5" marker-end="url(#arrAnsoff)"/>

    <rect x="380" y="280" width="300" height="230" rx="12" fill="#2a1414" stroke="#f87171" stroke-width="3"/>
    <text x="530" y="345" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">ÜBERGEORDNET GEWÄHLT:</text>
    <text x="530" y="365" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">Horizontale Diversifikation</text>
    <text x="530" y="390" text-anchor="middle" font-size="10.5" fill="#eceef5">Kneipe → Community-/</text>
    <text x="530" y="406" text-anchor="middle" font-size="10.5" fill="#eceef5">Spielebar (Brettspiele + Gaming)</text>
    <text x="530" y="428" text-anchor="middle" font-size="10" fill="#9aa0b4">umgesetzt über Hebel 1 + 2 ←</text>
  </svg>`,
    },
    {
      id: 'd7',
      number: 8,
      title: 'Strategy Map',
      subtitle: 'Kausalkette von der Lernperspektive zum Finanzziel.',
      bullets: [
        'Kausalkette: Lernen & Entwicklung → Prozesse → Kunde → Finanzen',
        'Prozesse: QR-System, Reservierungssystem, Brettspielverleih, Turnier-Playbooks',
        'Ziel: Umsatz +20 %, RoI +15 %, Kosten −20 % (über Effizienz, nicht Qualität)',
        'Merksatz: Immer von unten nach oben argumentieren',
      ],
      exam: [
        'Die Strategy Map macht die Kausalkette unserer Strategie sichtbar: Erst ein geschultes Team ermöglicht funktionierende Prozesse, die wiederum ein besseres Kundenerlebnis und letztlich die finanziellen Ziele ermöglichen.',
        'Wichtig für die Kostenseite: Die −20%-Kosten kommen bewusst aus Prozesseffizienz, nicht aus Abstrichen bei Qualität oder Tempo — sonst widerspräche das unserer Vision eines entspannten Ortes ohne Druck.',
      ],
      explain:
        'Lesrichtung von unten nach oben: Ohne geschultes Team keine funktionierenden Prozesse, ohne funktionierende Prozesse kein gutes Kundenerlebnis, ohne gutes Kundenerlebnis keine Finanzziele. Die Kostensenkung darf dabei nicht die Qualität treffen — das würde die Kette von unten zerstören.',
      merksatz: 'Immer von unten (Lernen) nach oben (Finanzen) argumentieren — nie umgekehrt.',
      svg: `<svg viewBox="0 0 700 580" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrUp2" markerWidth="10" markerHeight="10" refX="5" refY="9" orient="auto">
        <path d="M0,9 L5,0 L10,9 z" fill="#5a6079"/>
      </marker>
    </defs>
    <rect x="60" y="30" width="580" height="106" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2.5"/>
    <text x="350" y="58" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">FINANZEN</text>
    <text x="350" y="80" text-anchor="middle" font-size="11" fill="#eceef5">Umsatz +20% · RoI +15%</text>
    <text x="350" y="98" text-anchor="middle" font-size="11" fill="#eceef5">Kosten −20% — über Prozesseffizienz, nicht Qualität</text>
    <line x1="350" y1="136" x2="350" y2="184" stroke="#5a6079" stroke-width="2" marker-end="url(#arrUp2)"/>

    <rect x="60" y="186" width="580" height="90" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2.5"/>
    <text x="350" y="214" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">KUNDE</text>
    <text x="350" y="236" text-anchor="middle" font-size="11" fill="#eceef5">Reibungsloses Erlebnis, höhere Verweildauer &amp;</text>
    <text x="350" y="252" text-anchor="middle" font-size="11" fill="#eceef5">Zufriedenheit — getrennt je Segment Mo–Mi / Do–So</text>
    <line x1="350" y1="276" x2="350" y2="324" stroke="#5a6079" stroke-width="2" marker-end="url(#arrUp2)"/>

    <rect x="60" y="326" width="580" height="90" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2.5"/>
    <text x="350" y="354" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">INTERNE PROZESSE</text>
    <text x="350" y="376" text-anchor="middle" font-size="11" fill="#eceef5">QR-Bestellsystem · Reservierungs-/Slot-System für</text>
    <text x="350" y="392" text-anchor="middle" font-size="11" fill="#eceef5">Spielzonen (Brettspiele + Gaming) · Turnier-Playbooks</text>
    <line x1="350" y1="416" x2="350" y2="464" stroke="#5a6079" stroke-width="2" marker-end="url(#arrUp2)"/>

    <rect x="60" y="466" width="580" height="90" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2.5"/>
    <text x="350" y="494" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">LERNEN &amp; ENTWICKLUNG</text>
    <text x="350" y="516" text-anchor="middle" font-size="11" fill="#eceef5">Team geschult in Self-Service-System, Spielerklärung</text>
    <text x="350" y="532" text-anchor="middle" font-size="11" fill="#eceef5">(Brettspiele) und Turnier-/Community-Moderation</text>
  </svg>`,
    },
    {
      id: 'd8',
      number: 9,
      title: 'Balanced Scorecard',
      subtitle: 'KPIs je Perspektive, direkt aus der Strategy Map abgeleitet.',
      bullets: [
        '4 Perspektiven, je 2–3 KPIs — jede KPI auf die Strategy Map zurückführbar',
        'Finanzen: Umsatzwachstum, RoI, Kostenquote (über Effizienz); Kunde: NPS je Segment + Mitgliedschaftsquote',
        'Prozesse: Bearbeitungszeit, Auslastung, Beschwerdequote; Lernen & Entwicklung: Schulungsquote, Fluktuation',
        'Merksatz: Jede KPI muss auf die Strategy Map zurückführbar sein',
      ],
      exam: [
        'Unsere Balanced Scorecard übersetzt die Strategy Map in konkret messbare Kennzahlen, verteilt auf die vier klassischen Perspektiven.',
        'Neu gegenüber der reinen Finanzsteuerung: Die Mitgliedschaftsquote bei den Kunden und die Beschwerdequote im Buchungssystem machen sichtbar, ob Community-Bindung und Prozessqualität tatsächlich funktionieren — nicht nur der Umsatz.',
      ],
      explain:
        'Die BSC übersetzt die Strategy Map in messbare Größen und zwingt zur Priorisierung. Mitgliedschaftsquote und Beschwerdequote sind bewusst ergänzt, weil sie die beiden zentralen Spannungsfelder — Community-Bindung und Kostensenkung ohne Qualitätsverlust — direkt messbar machen.',
      merksatz: '4 Perspektiven — jede KPI muss auf eine Strategy-Map-Box zurückführbar sein.',
      svg: `<svg viewBox="0 0 700 580" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="320" height="260" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="180" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">FINANZEN</text>
    <text x="40" y="80" font-size="11.5" fill="#eceef5">• Umsatzwachstum ggü. Vorjahr</text>
    <text x="40" y="98" font-size="11.5" fill="#eceef5">  (Ziel +20%)</text>
    <text x="40" y="122" font-size="11.5" fill="#eceef5">• RoI (Ziel +15%)</text>
    <text x="40" y="146" font-size="11.5" fill="#eceef5">• Kostenquote (Ziel −20%,</text>
    <text x="40" y="164" font-size="11.5" fill="#eceef5">  über Effizienz, nicht Qualität)</text>

    <rect x="360" y="20" width="320" height="260" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="520" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">KUNDE</text>
    <text x="380" y="80" font-size="11.5" fill="#eceef5">• Kundenzufriedenheit / NPS,</text>
    <text x="380" y="98" font-size="11.5" fill="#eceef5">  getrennt je Segment Mo–Mi/Do–So</text>
    <text x="380" y="122" font-size="11.5" fill="#eceef5">• Neukunden/Monat Segment</text>
    <text x="380" y="140" font-size="11.5" fill="#eceef5">  Do–So (Ziel +10%)</text>
    <text x="380" y="164" font-size="11.5" fill="#eceef5">• Mitgliedschaftsquote / Anteil</text>
    <text x="380" y="182" font-size="11.5" fill="#eceef5">  wiederkehrender Gäste</text>

    <rect x="20" y="300" width="320" height="260" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="180" y="328" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">INTERNE PROZESSE</text>
    <text x="40" y="360" font-size="11.5" fill="#eceef5">• Ø Buchungs-/Wartezeit</text>
    <text x="40" y="378" font-size="11.5" fill="#eceef5">  (QR-System)</text>
    <text x="40" y="402" font-size="11.5" fill="#eceef5">• Auslastungsgrad Reservierungs-</text>
    <text x="40" y="420" font-size="11.5" fill="#eceef5">  system (Ziel 70–80%)</text>
    <text x="40" y="444" font-size="11.5" fill="#eceef5">• Beschwerdequote Buchungssystem</text>

    <rect x="360" y="300" width="320" height="260" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="520" y="328" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">LERNEN &amp; ENTWICKLUNG</text>
    <text x="380" y="360" font-size="11.5" fill="#eceef5">• Schulungsstunden je</text>
    <text x="380" y="378" font-size="11.5" fill="#eceef5">  Mitarbeiter/Jahr (Ziel 5)</text>
    <text x="380" y="402" font-size="11.5" fill="#eceef5">• Mitarbeiterzufriedenheit /</text>
    <text x="380" y="420" font-size="11.5" fill="#eceef5">  Fluktuation</text>
  </svg>`,
    },
  ],
}
