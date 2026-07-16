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
      title: 'Porter’s Five Forces — Competitive-Socializing-Nische',
      subtitle: 'Branchenstrukturanalyse für Runde 2 in Deutschland.',
      bullets: [
        'Rivalität lokal niedrig, aber branchenweites Kneipensterben (~2.900 Insolvenzen 2025)',
        'Neue Wettbewerber: moderat (Kapitalintensität + Lizenzpflicht Videospiele)',
        'Lieferantenmacht sinkend (Diversifizierung), Abnehmermacht steigend',
        'Merksatz: Attraktivität kommt aus der Nische, nicht aus der Gesamtbranche',
      ],
      exam: [
        'Die Branchenstrukturanalyse zeigt, dass die Wettbewerbsintensität in der Competitive-Socializing-Nische lokal niedrig ist, während die Gesamtbranche Gastronomie unter erheblichem Konsolidierungsdruck steht.',
        'Die Attraktivität unseres Konzepts ergibt sich also nicht aus der Gesamtbranche, sondern aus der gezielten Abweichung vom klassischen Kneipenangebot.',
      ],
      explain:
        'Vier von fünf Kräften sind moderat, eine (lokale Rivalität) ist niedrig — das ergibt eine <b>mittelhohe bis hohe Branchenattraktivität</b> für ein differenziertes Konzept, trotz struktureller Schwäche der Gesamtbranche Gastronomie.',
      merksatz: 'Attraktivität kommt aus der Nische, nicht aus der Gesamtbranche.',
      svg: `<svg viewBox="0 0 760 620" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrIn" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 z" fill="#5a6079"/>
      </marker>
    </defs>
    <circle cx="380" cy="310" r="85" fill="#1b1e2b" stroke="#ffb020" stroke-width="2.5"/>
    <text x="380" y="300" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#ffb020">RUNDE 2</text>
    <text x="380" y="318" text-anchor="middle" font-size="10.5" fill="#eceef5">Competitive-</text>
    <text x="380" y="333" text-anchor="middle" font-size="10.5" fill="#eceef5">Socializing-Nische</text>

    <rect x="270" y="10" width="220" height="95" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="380" y="32" text-anchor="middle" font-size="11" font-weight="bold" fill="#4ade80">RIVALITÄT BESTEHENDER</text>
    <text x="380" y="47" text-anchor="middle" font-size="11" font-weight="bold" fill="#4ade80">WETTBEWERBER — NIEDRIG</text>
    <text x="380" y="66" text-anchor="middle" font-size="10" fill="#eceef5">Kaum direkte Anbieter in Steglitz,</text>
    <text x="380" y="80" text-anchor="middle" font-size="10" fill="#eceef5">aber branchenweites "Kneipensterben"</text>
    <text x="380" y="94" text-anchor="middle" font-size="10" fill="#eceef5">(~2.900 Insolvenzen 2025, DEHOGA)</text>
    <line x1="380" y1="105" x2="380" y2="228" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="530" y="130" width="215" height="95" rx="10" fill="#3a2a12" stroke="#fbbf24" stroke-width="2"/>
    <text x="637" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">NEUE WETTBEWERBER</text>
    <text x="637" y="167" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">— MODERAT</text>
    <text x="637" y="186" text-anchor="middle" font-size="10" fill="#eceef5">Kapitalintensität (Konsolen, Umbau)</text>
    <text x="637" y="200" text-anchor="middle" font-size="10" fill="#eceef5">+ Lizenzpflicht öffentl. Spielaufführung</text>
    <text x="637" y="214" text-anchor="middle" font-size="10" fill="#eceef5">als reale Eintrittshürde</text>
    <line x1="530" y1="200" x2="450" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="530" y="390" width="215" height="95" rx="10" fill="#3a2a12" stroke="#fbbf24" stroke-width="2"/>
    <text x="637" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">LIEFERANTENMACHT</text>
    <text x="637" y="427" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">— SINKEND</text>
    <text x="637" y="446" text-anchor="middle" font-size="10" fill="#eceef5">Kein Exklusivvertrag mehr (Kindl raus),</text>
    <text x="637" y="460" text-anchor="middle" font-size="10" fill="#eceef5">bewusste Diversifizierung der</text>
    <text x="637" y="474" text-anchor="middle" font-size="10" fill="#eceef5">Getränkepartner</text>
    <line x1="530" y1="420" x2="450" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="15" y="390" width="215" height="95" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="122" y="412" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">ABNEHMERMACHT</text>
    <text x="122" y="427" text-anchor="middle" font-size="11" font-weight="bold" fill="#f87171">— STEIGEND</text>
    <text x="122" y="446" text-anchor="middle" font-size="10" fill="#eceef5">Junge Zielgruppe wechselfreudig,</text>
    <text x="122" y="460" text-anchor="middle" font-size="10" fill="#eceef5">sinkender Alkoholkonsum bei</text>
    <text x="122" y="474" text-anchor="middle" font-size="10" fill="#eceef5">Gen Z (BZgA-Daten)</text>
    <line x1="230" y1="420" x2="310" y2="345" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>

    <rect x="15" y="130" width="215" height="95" rx="10" fill="#3a2a12" stroke="#fbbf24" stroke-width="2"/>
    <text x="122" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">SUBSTITUTE</text>
    <text x="122" y="167" text-anchor="middle" font-size="11" font-weight="bold" fill="#fbbf24">— MODERAT</text>
    <text x="122" y="186" text-anchor="middle" font-size="10" fill="#eceef5">Home-Gaming/Streaming ersetzt</text>
    <text x="122" y="200" text-anchor="middle" font-size="10" fill="#eceef5">das Spiel, nicht die Geselligkeit</text>
    <text x="122" y="214" text-anchor="middle" font-size="10" fill="#eceef5">(Bowling, Escape Rooms als Alternative)</text>
    <line x1="230" y1="200" x2="310" y2="280" stroke="#5a6079" stroke-width="1.5" marker-end="url(#arrIn)"/>
  </svg>`,
    },
    {
      id: 'd5',
      number: 5,
      title: 'PESTEL-Analyse',
      subtitle: 'Je 2 Faktoren pro Dimension, mit realen Kennzahlen.',
      bullets: [
        'Social + Technological = Rückenwind (Alkoholrückgang, Games-Markt-Boom)',
        'Political + Economic = Gegenwind (MwSt. nur auf Speisen, Umsatzrückgang Branche)',
        'Legal: unterschätztes Risiko – Lizenzpflicht öffentliche Videospielwiedergabe',
        'Merksatz: S+T Rückenwind, P+E Gegenwind, Legal unterschätzt',
      ],
      exam: [
        'Die PESTEL-Analyse zeigt ein gemischtes Bild: Gesellschaftliche und technologische Trends wie sinkender Alkoholkonsum und der Gaming-Boom sprechen klar für unser Konzept, während politische und wirtschaftliche Faktoren die Ausgangslage belasten.',
        'Besonders hervorzuheben ist das rechtliche Risiko der Lizenzpflicht für öffentlich gespielte Videospiele, das in klassischen Kneipen-Fallstudien selten thematisiert wird.',
      ],
      explain:
        'Social und Technological wirken klar als <b>Rückenwind</b> (Datenlage stützt das Konzept direkt). Legal enthält den am meisten unterschätzten Punkt: die Lizenzpflicht für öffentlich gespielte Videospiele.',
      merksatz: 'S+T = Rückenwind, P+E = Gegenwind, Legal = unterschätztes Risiko.',
      svg: `<svg viewBox="0 0 900 440" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="280" height="190" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="155" y="40" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">POLITICAL</text>
    <text x="30" y="65" font-size="10.5" fill="#eceef5">• MwSt.-Senkung 2026 nur für</text>
    <text x="30" y="79" font-size="10.5" fill="#eceef5">  Speisen (7%), nicht Getränke</text>
    <text x="30" y="103" font-size="10.5" fill="#eceef5">• Jugendschutz bei gemischtem</text>
    <text x="30" y="117" font-size="10.5" fill="#eceef5">  Publikum (Alkohol + Turniere)</text>

    <rect x="310" y="15" width="280" height="190" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="450" y="40" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">ECONOMIC</text>
    <text x="325" y="65" font-size="10.5" fill="#eceef5">• Branchenumsatz real -15,1%</text>
    <text x="325" y="79" font-size="10.5" fill="#eceef5">  ggü. 2019 (Destatis/DEHOGA)</text>
    <text x="325" y="103" font-size="10.5" fill="#eceef5">• Steigende Personalkosten →</text>
    <text x="325" y="117" font-size="10.5" fill="#eceef5">  treibt Prozessoptimierung</text>

    <rect x="605" y="15" width="280" height="190" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="745" y="40" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">SOCIAL</text>
    <text x="620" y="65" font-size="10.5" fill="#eceef5">• Alkoholkonsum junger Menschen</text>
    <text x="620" y="79" font-size="10.5" fill="#eceef5">  stark rückläufig (BZgA)</text>
    <text x="620" y="103" font-size="10.5" fill="#eceef5">• Bedürfnis nach analogen</text>
    <text x="620" y="117" font-size="10.5" fill="#eceef5">  "Third Places" gegen Vereinzelung</text>

    <rect x="15" y="230" width="280" height="190" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="155" y="255" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">TECHNOLOGICAL</text>
    <text x="30" y="280" font-size="10.5" fill="#eceef5">• Games-Markt DE: 9,4 Mrd. € 2025,</text>
    <text x="30" y="294" font-size="10.5" fill="#eceef5">  Konsolen +26% (Switch 2)</text>
    <text x="30" y="318" font-size="10.5" fill="#eceef5">• Digitalisierung von Bestell-/</text>
    <text x="30" y="332" font-size="10.5" fill="#eceef5">  Reservierungssystemen</text>

    <rect x="310" y="230" width="280" height="190" rx="10" fill="#1b1e2b" stroke="#4ade80" stroke-width="2"/>
    <text x="450" y="255" text-anchor="middle" font-size="13" font-weight="bold" fill="#4ade80">ENVIRONMENTAL</text>
    <text x="325" y="280" font-size="10.5" fill="#eceef5">• Stromverbrauch Konsolen/</text>
    <text x="325" y="294" font-size="10.5" fill="#eceef5">  Bildschirme vs. Energieeffizienz</text>
    <text x="325" y="318" font-size="10.5" fill="#eceef5">• Verpackungsvorgaben bei</text>
    <text x="325" y="332" font-size="10.5" fill="#eceef5">  Snacks (Mehrwegpflicht)</text>

    <rect x="605" y="230" width="280" height="190" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="745" y="255" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">LEGAL</text>
    <text x="620" y="280" font-size="10.5" fill="#eceef5">• Lizenzpflicht öffentl. Wiedergabe</text>
    <text x="620" y="294" font-size="10.5" fill="#eceef5">  von Videospielen (EULA!)</text>
    <text x="620" y="318" font-size="10.5" fill="#eceef5">• Vergnügungssteuer/Konzession +</text>
    <text x="620" y="332" font-size="10.5" fill="#eceef5">  vertraglicher Kindl-Ausstieg</text>
  </svg>`,
    },
    {
      id: 'd6',
      number: 6,
      title: 'Ansoff-Matrix',
      subtitle: 'Bewusst getrennte Wachstumsstrategie je Zielgruppe.',
      bullets: [
        'Mo–Mi = Produktentwicklung (neues Angebot, bestehende Kunden)',
        'Do–So = Marktentwicklung (neue Zielgruppe, bestehendes Produkt)',
        'Diversifikation bewusst vermieden (zu hohes Risiko)',
        'Merksatz: Beide gewählten Felder bauen auf vorhandenen Assets auf',
      ],
      exam: [
        'Wir verfolgen bewusst zwei getrennte Ansoff-Strategien: Produktentwicklung unter der Woche für unsere bestehende Stammkundschaft und Marktentwicklung am Wochenende für eine neue, jüngere Zielgruppe.',
        'Eine echte Diversifikation haben wir explizit ausgeschlossen, da sie angesichts der begrenzten personellen Kapazität ein zu hohes Risiko darstellen würde.',
      ],
      explain:
        'Beide gewählten Quadranten bauen auf vorhandenen Assets auf (Standort, Team, Stammkundschaft) — das senkt das Risiko gegenüber einer echten Diversifikation deutlich.',
      merksatz: 'Mo–Mi = Produktentwicklung, Do–So = Marktentwicklung, Diversifikation = bewusst nicht gewählt.',
      svg: `<svg viewBox="0 0 700 560" xmlns="http://www.w3.org/2000/svg">
    <text x="230" y="30" text-anchor="middle" font-size="12.5" fill="#9aa0b4">Bestehendes Produkt</text>
    <text x="530" y="30" text-anchor="middle" font-size="12.5" fill="#9aa0b4">Neues Produkt</text>
    <text x="40" y="180" text-anchor="middle" font-size="12.5" fill="#9aa0b4" transform="rotate(-90 40 180)">Bestehender Markt</text>
    <text x="40" y="440" text-anchor="middle" font-size="12.5" fill="#9aa0b4" transform="rotate(-90 40 440)">Neuer Markt</text>

    <rect x="80" y="50" width="300" height="230" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="230" y="150" text-anchor="middle" font-size="13" font-weight="bold" fill="#7d8296">Marktdurchdringung</text>
    <text x="230" y="170" text-anchor="middle" font-size="10.5" fill="#7d8296">(nicht Kernstrategie —</text>
    <text x="230" y="184" text-anchor="middle" font-size="10.5" fill="#7d8296">Betrieb ist bereits stagnierend)</text>

    <rect x="380" y="50" width="300" height="230" fill="#3a2a12" stroke="#ffb020" stroke-width="2.5"/>
    <text x="530" y="130" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">Produktentwicklung</text>
    <text x="530" y="152" text-anchor="middle" font-size="10.5" fill="#eceef5">GEWÄHLT (Mo–Mi)</text>
    <text x="530" y="174" text-anchor="middle" font-size="10.5" fill="#eceef5">Old-School-Events für</text>
    <text x="530" y="190" text-anchor="middle" font-size="10.5" fill="#eceef5">bestehende Stammkunden</text>

    <rect x="80" y="280" width="300" height="230" fill="#122a2b" stroke="#34d3c4" stroke-width="2.5"/>
    <text x="230" y="360" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">Marktentwicklung</text>
    <text x="230" y="382" text-anchor="middle" font-size="10.5" fill="#eceef5">GEWÄHLT (Do–So)</text>
    <text x="230" y="404" text-anchor="middle" font-size="10.5" fill="#eceef5">Neue junge Zielgruppe für</text>
    <text x="230" y="420" text-anchor="middle" font-size="10.5" fill="#eceef5">bestehendes Kernprodukt</text>

    <rect x="380" y="280" width="300" height="230" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="530" y="380" text-anchor="middle" font-size="13" font-weight="bold" fill="#7d8296">Diversifikation</text>
    <text x="530" y="402" text-anchor="middle" font-size="10.5" fill="#7d8296">bewusst vermieden —</text>
    <text x="530" y="418" text-anchor="middle" font-size="10.5" fill="#7d8296">zu hohes Risiko</text>
  </svg>`,
    },
    {
      id: 'd7',
      number: 7,
      title: 'Strategy Map',
      subtitle: 'Kausalkette von der Lernperspektive zum Finanzziel.',
      bullets: [
        'Kausalkette: Lernen & Entwicklung → Prozesse → Kunde → Finanzen',
        'Prozesse: QR-System, Reservierungssystem, Turnier-Playbooks',
        'Ziel: Umsatz +20 %, Kosten −20 %, RoI +15 %',
        'Merksatz: Immer von unten nach oben argumentieren',
      ],
      exam: [
        'Die Strategy Map macht die Kausalkette unserer Strategie sichtbar: Erst ein geschultes Team ermöglicht funktionierende Prozesse, die wiederum ein besseres Kundenerlebnis und letztlich die finanziellen Ziele ermöglichen.',
        'Diese Logik zeigt, dass unsere Umsatz- und Kostenziele kein Selbstzweck sind, sondern das Ergebnis einer konsequenten Bottom-up-Kette.',
      ],
      explain:
        'Lesrichtung von unten nach oben: Ohne geschultes Team keine funktionierenden Prozesse, ohne funktionierende Prozesse kein gutes Kundenerlebnis, ohne gutes Kundenerlebnis keine Finanzziele.',
      merksatz: 'Immer von unten (Lernen) nach oben (Finanzen) argumentieren — nie umgekehrt.',
      svg: `<svg viewBox="0 0 700 560" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrUp2" markerWidth="10" markerHeight="10" refX="5" refY="9" orient="auto">
        <path d="M0,9 L5,0 L10,9 z" fill="#5a6079"/>
      </marker>
    </defs>
    <rect x="60" y="30" width="580" height="90" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2.5"/>
    <text x="350" y="58" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">FINANZEN</text>
    <text x="350" y="80" text-anchor="middle" font-size="11.5" fill="#eceef5">Umsatz +20% · Kosten −20% · RoI +15%</text>
    <line x1="350" y1="120" x2="350" y2="168" stroke="#5a6079" stroke-width="2" marker-end="url(#arrUp2)"/>

    <rect x="60" y="170" width="580" height="90" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2.5"/>
    <text x="350" y="198" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">KUNDE</text>
    <text x="350" y="220" text-anchor="middle" font-size="11" fill="#eceef5">Reibungsloses Erlebnis, höhere Verweildauer &amp;</text>
    <text x="350" y="236" text-anchor="middle" font-size="11" fill="#eceef5">Zufriedenheit — getrennt je Segment Mo–Mi / Do–So</text>
    <line x1="350" y1="260" x2="350" y2="308" stroke="#5a6079" stroke-width="2" marker-end="url(#arrUp2)"/>

    <rect x="60" y="310" width="580" height="90" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2.5"/>
    <text x="350" y="338" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">INTERNE PROZESSE</text>
    <text x="350" y="360" text-anchor="middle" font-size="11" fill="#eceef5">QR-Bestellsystem · Reservierungs-/Slot-System für</text>
    <text x="350" y="376" text-anchor="middle" font-size="11" fill="#eceef5">Spielzonen · standardisierte Turnier-Playbooks</text>
    <line x1="350" y1="400" x2="350" y2="448" stroke="#5a6079" stroke-width="2" marker-end="url(#arrUp2)"/>

    <rect x="60" y="450" width="580" height="90" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2.5"/>
    <text x="350" y="478" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">LERNEN &amp; ENTWICKLUNG</text>
    <text x="350" y="500" text-anchor="middle" font-size="11" fill="#eceef5">Team geschult in Self-Service-System und</text>
    <text x="350" y="516" text-anchor="middle" font-size="11" fill="#eceef5">Turnier-Moderation</text>
  </svg>`,
    },
    {
      id: 'd8',
      number: 8,
      title: 'Balanced Scorecard',
      subtitle: 'Je 2 KPIs pro Perspektive.',
      bullets: [
        '4 Perspektiven × 2 KPIs = 8 KPIs insgesamt',
        'Finanzen: Umsatzwachstum, RoI; Kunde: Neukunden, NPS je Segment',
        'Prozesse: Bearbeitungszeit, Auslastung; Lernen & Entwicklung: Schulungsquote, Fluktuation',
        'Merksatz: Jede KPI muss auf die Strategy Map zurückführbar sein',
      ],
      exam: [
        'Unsere Balanced Scorecard übersetzt die Strategy Map in acht konkret messbare Kennzahlen, verteilt auf die vier klassischen Perspektiven.',
        'Jede einzelne Kennzahl lässt sich eindeutig auf eine Maßnahme in der Strategy Map zurückführen, wodurch Zielerreichung nicht nur behauptet, sondern nachprüfbar gesteuert wird.',
      ],
      explain:
        'Die BSC übersetzt die Strategy Map in messbare Größen — je 2 KPIs pro Perspektive genügen laut Aufgabenstellung und zwingen zur Priorisierung.',
      merksatz: '4 Perspektiven, 8 KPIs insgesamt — jede KPI muss auf eine Strategy-Map-Box zurückführbar sein.',
      svg: `<svg viewBox="0 0 700 500" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="320" height="220" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="180" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">FINANZEN</text>
    <text x="40" y="80" font-size="11.5" fill="#eceef5">• Umsatzwachstum ggü. Vorjahr</text>
    <text x="40" y="98" font-size="11.5" fill="#eceef5">  (Ziel +20%)</text>
    <text x="40" y="122" font-size="11.5" fill="#eceef5">• RoI (Ziel +15%)</text>

    <rect x="360" y="20" width="320" height="220" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="520" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">KUNDE</text>
    <text x="380" y="80" font-size="11.5" fill="#eceef5">• Neukunden/Monat Segment</text>
    <text x="380" y="98" font-size="11.5" fill="#eceef5">  Do–So (Ziel +10%)</text>
    <text x="380" y="122" font-size="11.5" fill="#eceef5">• NPS, getrennt je Segment</text>
    <text x="380" y="140" font-size="11.5" fill="#eceef5">  Mo–Mi / Do–So erhoben</text>

    <rect x="20" y="260" width="320" height="220" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="180" y="288" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">INTERNE PROZESSE</text>
    <text x="40" y="320" font-size="11.5" fill="#eceef5">• Ø Bearbeitungszeit pro</text>
    <text x="40" y="338" font-size="11.5" fill="#eceef5">  Bestellung (QR-System)</text>
    <text x="40" y="362" font-size="11.5" fill="#eceef5">• Auslastungsgrad Reservierungs-</text>
    <text x="40" y="380" font-size="11.5" fill="#eceef5">  system (Ziel 70–80%)</text>

    <rect x="360" y="260" width="320" height="220" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="520" y="288" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">LERNEN &amp; ENTWICKLUNG</text>
    <text x="380" y="320" font-size="11.5" fill="#eceef5">• Anteil geschulter Mitarbeitender</text>
    <text x="380" y="338" font-size="11.5" fill="#eceef5">  in neuen Prozessen</text>
    <text x="380" y="362" font-size="11.5" fill="#eceef5">• Mitarbeiterfluktuation/</text>
    <text x="380" y="380" font-size="11.5" fill="#eceef5">  -zufriedenheit</text>
  </svg>`,
    },
  ],
}
