import type { Chapter } from './types'

export const chapter3: Chapter = {
  id: 'kap3',
  number: 3,
  title: 'Integrative Managementsysteme',
  short: 'Integrativ',
  color: 'teal',
  diagrams: [
    {
      id: 'd9',
      number: 9,
      title: 'PDCA-Zyklus — Qualitätsmanagement',
      subtitle: 'Prozessoptimierungen aus Kapitel 2 werden durch PDCA erst betriebssicher.',
      bullets: [
        'Plan: getrennte Qualitätsstandards je Modus',
        'Do: die Prozessoptimierungen (QR, Reservierung, Playbooks) im Betrieb verankert',
        'Check: kurze Sterne-Bewertung über QR-App nach jedem Besuch',
        'Bei Qualitätsproblemen: Ursachenanalyse per Ishikawa-Diagramm statt Ad-hoc-Reaktion',
        'Merksatz: Kein ISO-Zertifikat, sondern ein schlanker, wiederkehrender Kreislauf',
      ],
      exam: [
        'Unser Qualitätsmanagement folgt bewusst keinem vollständigen ISO-Zertifizierungssystem, sondern einem schlanken PDCA-Zyklus, der zur Größe unseres Betriebs passt.',
        'Der Feedback-Loop läuft über eine kurze Sterne-Bewertung in der QR-App nach jedem Besuch; treten wiederkehrende Qualitätsprobleme auf, nutzen wir ein Ishikawa-Diagramm zur strukturierten Ursachenanalyse statt einzelne Symptome zu beheben.',
      ],
      explain:
        'Der PDCA-Zyklus macht die Prozessoptimierungen aus Kapitel 2 erst zu echten Qualitätssicherungsinstrumenten — ohne Check/Act blieben sie einmalige technische Lösungen ohne Nachsteuerung. Das Ishikawa-Diagramm ergänzt PDCA gezielt dort, wo ein Problem mehrere mögliche Ursachen haben kann (Mensch, Prozess, Technik, Umfeld).',
      merksatz: 'Kein ISO-Zertifikat, sondern ein schlanker, wiederkehrender Plan–Do–Check–Act-Kreislauf — bei Problemen ergänzt um Ishikawa-Ursachenanalyse.',
      svg: `<svg viewBox="0 0 700 620" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrCyc" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto">
        <path d="M0,0 L9,4.5 L0,9 z" fill="#5a6079"/>
      </marker>
    </defs>
    <circle cx="350" cy="310" r="72" fill="#1b1e2b" stroke="#eceef5" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="350" y="300" text-anchor="middle" font-size="12" font-weight="bold" fill="#eceef5">Kontinuierliche</text>
    <text x="350" y="316" text-anchor="middle" font-size="12" font-weight="bold" fill="#eceef5">Qualitätssicherung</text>
    <text x="350" y="334" text-anchor="middle" font-size="10" fill="#9aa0b4">Ishikawa bei Problemen</text>

    <rect x="60" y="20" width="270" height="130" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="195" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">PLAN</text>
    <text x="75" y="68" font-size="10.5" fill="#eceef5">Getrennte Standards je Modus:</text>
    <text x="75" y="84" font-size="10.5" fill="#eceef5">Mo–Mi Service &amp; Verlässlichkeit,</text>
    <text x="75" y="100" font-size="10.5" fill="#eceef5">Do–So Verfügbarkeit &amp; Fairness.</text>
    <text x="75" y="120" font-size="10.5" fill="#eceef5">BSC-KPIs aus Kap. 2 als Zielgröße.</text>

    <rect x="370" y="20" width="270" height="130" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="505" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">DO</text>
    <text x="385" y="68" font-size="10.5" fill="#eceef5">QR-Bestellsystem, Reservierungs-/</text>
    <text x="385" y="84" font-size="10.5" fill="#eceef5">Slot-System &amp; Turnier-Playbooks</text>
    <text x="385" y="100" font-size="10.5" fill="#eceef5">im Tagesbetrieb verankert.</text>

    <rect x="370" y="470" width="270" height="130" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="505" y="495" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">CHECK</text>
    <text x="385" y="518" font-size="10.5" fill="#eceef5">Kurze Sterne-Bewertung über QR-App</text>
    <text x="385" y="534" font-size="10.5" fill="#eceef5">nach jedem Besuch, Team-Feedback-</text>
    <text x="385" y="550" font-size="10.5" fill="#eceef5">runden, monatliche BSC-Auswertung</text>
    <text x="385" y="566" font-size="10.5" fill="#eceef5">(NPS je Segment).</text>

    <rect x="60" y="470" width="270" height="130" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="195" y="495" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">ACT</text>
    <text x="75" y="518" font-size="10.5" fill="#eceef5">Playbook-Nachschärfung, Slot-</text>
    <text x="75" y="534" font-size="10.5" fill="#eceef5">Anpassung, Nachschulung bei</text>
    <text x="75" y="550" font-size="10.5" fill="#eceef5">Abweichungen — Ergebnis fließt</text>
    <text x="75" y="566" font-size="10.5" fill="#eceef5">in die nächste Planungsrunde.</text>

    <path d="M330,60 L370,60" stroke="#5a6079" stroke-width="2" marker-end="url(#arrCyc)"/>
    <path d="M505,150 L505,470" stroke="#5a6079" stroke-width="2" stroke-dasharray="0" marker-end="url(#arrCyc)" fill="none"/>
    <path d="M370,540 L330,540" stroke="#5a6079" stroke-width="2" marker-end="url(#arrCyc)"/>
    <path d="M195,470 L195,150" stroke="#5a6079" stroke-width="2" marker-end="url(#arrCyc)" fill="none"/>
  </svg>`,
    },
    {
      id: 'd10',
      number: 10,
      title: 'Zielkonflikt Umwelt/Energie',
      subtitle: 'Gaming-Ambition vs. Energieeffizienz-Anspruch — gesteuert, nicht aufgelöst.',
      bullets: [
        'Gaming-Ambition erhöht Stromverbrauch vs. Effizienzanspruch/-20 %-Ziel',
        'Gegenmaßnahmen: effiziente Geräte, Kopplung an Reservierungssystem, Verbrauchstransparenz',
        'Struktureller Vorteil gegenläufig: kein Küchenbetrieb, langlebige Spiele, Mehrweg = Basis-Energiebilanz bleibt gut',
        'Merksatz: Der Zielkonflikt wird gesteuert, nicht aufgelöst',
      ],
      exam: [
        'Der zusätzliche Stromverbrauch durch die Gaming-Ausstattung steht in einem echten Zielkonflikt zu unserem Kostensenkungsziel von zwanzig Prozent, den wir bewusst nicht wegdefinieren, sondern aktiv steuern.',
        'Gleichzeitig haben wir als Bar ohne Küchenbetrieb und mit langlebigen Brettspielen statt Wegwerfprodukten eine strukturell gute Ausgangs-Energiebilanz — der Gaming-Mehrverbrauch verschlechtert sie, hebt sie aber nicht auf.',
      ],
      explain:
        'Ein vollständiger Ausgleich ist für einen Kleinbetrieb nicht realistisch — das Konzept setzt bewusst auf dokumentierte Abwägung statt auf ein nicht haltbares Nachhaltigkeitsversprechen. Wichtig für die Prüfung: Der Zielkonflikt betrifft nur den Gaming-Mehrverbrauch, nicht den Betrieb insgesamt — ohne Küche und mit langlebigen Spielen startet Runde 2 von einer strukturell besseren Basis als ein klassisches Restaurant.',
      merksatz: 'Der Zielkonflikt wird gesteuert (Slot-Kopplung, Transparenz), nicht wegdefiniert — und betrifft nur den Gaming-Mehrverbrauch, nicht die insgesamt gute Energiebilanz des Konzepts.',
      svg: `<svg viewBox="0 0 700 560" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="290" height="120" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="165" y="48" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#f87171">GAMING-AMBITION</text>
    <text x="35" y="72" font-size="10.5" fill="#eceef5">Konsolen, Bildschirme, Sound-/</text>
    <text x="35" y="88" font-size="10.5" fill="#eceef5">Lichttechnik für Do–So erhöhen</text>
    <text x="35" y="104" font-size="10.5" fill="#eceef5">den Stromverbrauch spürbar.</text>

    <rect x="390" y="20" width="290" height="120" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="535" y="48" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#4ade80">EFFIZIENZ-ANSPRUCH</text>
    <text x="405" y="72" font-size="10.5" fill="#eceef5">Leitbild ("verantwortungsvoller</text>
    <text x="405" y="88" font-size="10.5" fill="#eceef5">Umgang") + Kostenziel −20%</text>
    <text x="405" y="104" font-size="10.5" fill="#eceef5">verlangen Energieeffizienz.</text>

    <circle cx="350" cy="80" r="26" fill="#1b1e2b" stroke="#eceef5" stroke-width="2"/>
    <text x="350" y="86" text-anchor="middle" font-size="14" font-weight="bold" fill="#eceef5">VS</text>

    <text x="350" y="180" text-anchor="middle" font-size="12.5" fill="#9aa0b4">Gegenmaßnahmen (Steuerung statt Auflösung)</text>

    <rect x="15" y="200" width="215" height="230" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="122" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">Effiziente Geräte</text>
    <text x="30" y="255" font-size="10.5" fill="#eceef5">Aktuelle Konsolengeneration</text>
    <text x="30" y="271" font-size="10.5" fill="#eceef5">mit Stand-by-Automatik statt</text>
    <text x="30" y="287" font-size="10.5" fill="#eceef5">Dauerbetrieb, LED-Beleuchtung</text>
    <text x="30" y="303" font-size="10.5" fill="#eceef5">in Spielzonen.</text>

    <rect x="242" y="200" width="215" height="230" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="349" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">Kopplung an Slots</text>
    <text x="257" y="255" font-size="10.5" fill="#eceef5">Hardware läuft nur Do–So</text>
    <text x="257" y="271" font-size="10.5" fill="#eceef5">und nur in tatsächlich</text>
    <text x="257" y="287" font-size="10.5" fill="#eceef5">gebuchten Slots — Reservie-</text>
    <text x="257" y="303" font-size="10.5" fill="#eceef5">rungssystem = Energiesteuerung.</text>

    <rect x="469" y="200" width="216" height="230" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="577" y="228" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#ffb020">Verbrauch sichtbar machen</text>
    <text x="484" y="255" font-size="10.5" fill="#eceef5">Einfache Verbrauchserfassung</text>
    <text x="484" y="271" font-size="10.5" fill="#eceef5">je Modus, um Mehrverbrauch</text>
    <text x="484" y="287" font-size="10.5" fill="#eceef5">in der Kostenplanung sichtbar</text>
    <text x="484" y="303" font-size="10.5" fill="#eceef5">zu halten statt ihn zu verstecken.</text>

    <rect x="15" y="450" width="670" height="90" rx="10" fill="#122a2b" stroke="#4ade80" stroke-width="2"/>
    <text x="350" y="475" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#4ade80">GEGENLÄUFIGER STRUKTURVORTEIL — Basis-Energiebilanz bleibt gut</text>
    <text x="350" y="498" text-anchor="middle" font-size="10.5" fill="#eceef5">Kein Küchenbetrieb (kein Ofen/keine Fritteuse) senkt den Grundverbrauch strukturell ·</text>
    <text x="350" y="516" text-anchor="middle" font-size="10.5" fill="#eceef5">Mehrweg/Glasflaschen und langlebige Brettspiele statt Wegwerfprodukten = wenig Abfall</text>
  </svg>`,
    },
    {
      id: 'd11',
      number: 11,
      title: 'Arbeitsschutz-Überblick',
      subtitle: 'Vier Anforderungen, die über eine klassische Kneipe hinausgehen.',
      bullets: [
        'Lärmschutz zwischen Bar- und Spielzone (akustisch, nicht nur räumlich)',
        'Ergonomie: Sackkarren gegen Rückenbelastung, Sitz-/Stehmöglichkeiten, Hebehilfen',
        'Jugendschutz-Schulung wiederkehrend + Deeskalationstraining für Konfliktfälle',
        'Sicherheit: Schichtpläne mit Pausenregelung, Ersthelfer pro Schicht, Brandschutz bei Events',
        'Merksatz: Alle Punkte sind aus dem Doppelbetrieb bzw. der Event-/Turnierlogik abgeleitet',
      ],
      exam: [
        'Der Doppelbetrieb aus Bar und Spielzonenbetreuung erzeugt Arbeitsschutzanforderungen, die über eine klassische Kneipe hinausgehen, etwa akustische Lärmtrennung und Sackkarren gegen Rückenbelastung beim Auf-/Abbau von Turnierequipment.',
        'Ergänzend sichern Schichtpläne mit Pausenregelung, ein Ersthelfer pro Schicht, Deeskalationstraining und Brandschutzvorkehrungen bei Events die Mehrfachbelastung durch den kombinierten Bar- und Spielbetrieb ab.',
      ],
      explain:
        'Der Doppelbetrieb aus Bar und Spielzonenbetreuung erzeugt Anforderungen, die eine normale Kneipe nicht kennt — von akustischer Lärmtrennung bis zu Hebehilfen für Turnierequipment. Schichtpläne mit Pausenregelung, Ersthelfer und Deeskalationstraining fangen zusätzlich die Mehrfachbelastung und mögliche Konfliktsituationen im Publikumsverkehr ab.',
      merksatz: 'Jede Arbeitsschutz-Anforderung lässt sich auf Mo–Mi/Do–So, den Doppelbetrieb oder die Event-/Turnierlogik zurückführen.',
      svg: `<svg viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="15" width="320" height="180" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="175" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#34d3c4">LÄRMSCHUTZ</text>
    <text x="30" y="68" font-size="10.5" fill="#eceef5">Akustische Trennung Bar-/Spielzone —</text>
    <text x="30" y="84" font-size="10.5" fill="#eceef5">nicht nur räumlich, sondern schallwirksam</text>
    <text x="30" y="100" font-size="10.5" fill="#eceef5">(Trennwände, Absorption) gegen</text>
    <text x="30" y="116" font-size="10.5" fill="#eceef5">Dauerbelastung des Personals.</text>

    <rect x="365" y="15" width="320" height="180" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="525" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffb020">ERGONOMIE</text>
    <text x="380" y="68" font-size="10.5" fill="#eceef5">Sackkarren gegen Rückenbelastung</text>
    <text x="380" y="84" font-size="10.5" fill="#eceef5">beim Auf-/Abbau von Turnierequipment,</text>
    <text x="380" y="100" font-size="10.5" fill="#eceef5">Sitz-/Stehmöglichkeiten an der</text>
    <text x="380" y="116" font-size="10.5" fill="#eceef5">Reservierungsstation.</text>

    <rect x="15" y="225" width="320" height="180" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="175" y="252" text-anchor="middle" font-size="13" font-weight="bold" fill="#f87171">JUGENDSCHUTZ &amp; DEESKALATION</text>
    <text x="30" y="278" font-size="10.5" fill="#eceef5">Wiederkehrende Jugendschutz-</text>
    <text x="30" y="294" font-size="10.5" fill="#eceef5">Schulung: Alterskontrollen &amp; Ausschank-</text>
    <text x="30" y="310" font-size="10.5" fill="#eceef5">grenzen bei gemischtem Publikum +</text>
    <text x="30" y="326" font-size="10.5" fill="#eceef5">Deeskalationstraining für Konfliktfälle.</text>

    <rect x="365" y="225" width="320" height="180" rx="10" fill="#241a30" stroke="#a78bfa" stroke-width="2"/>
    <text x="525" y="252" text-anchor="middle" font-size="13" font-weight="bold" fill="#a78bfa">SCHICHT &amp; SICHERHEIT</text>
    <text x="380" y="278" font-size="10.5" fill="#eceef5">Schichtpläne mit Pausenregelung gegen</text>
    <text x="380" y="294" font-size="10.5" fill="#eceef5">Mehrfachbelastung, Ersthelfer pro</text>
    <text x="380" y="310" font-size="10.5" fill="#eceef5">Schicht, Brandschutz bei Events —</text>
    <text x="380" y="326" font-size="10.5" fill="#eceef5">Playbooks senken zusätzlich Fehler.</text>
  </svg>`,
    },
    {
      id: 'd12',
      number: 12,
      title: 'Datenschutz & IT-Sicherheit',
      subtitle: 'Vom Gast zur Schutzmaßnahme — entlang der digitalen Prozesse aus Kapitel 2.',
      bullets: [
        'QR-/Reservierungssystem verarbeiten personenbezogene Daten (DSGVO)',
        'Datensparsamkeit, verschlüsselte Speicherung, klares Löschkonzept',
        'PCI-DSS-konformer Zahlungsdienstleister statt Eigenentwicklung, WLAN-Trennung Gäste-/Verwaltungsnetz',
        'Merksatz: Keine Eigenentwicklung bei Daten/Zahlungen',
      ],
      exam: [
        'Da unser QR-Bestell- und Reservierungssystem personenbezogene und teilweise Zahlungsdaten verarbeiten, setzen wir konsequent auf zertifizierte Drittanbieter statt auf Eigenentwicklungen.',
        'Ein Datenschutzvorfall würde gerade die digital-affine junge Zielgruppe verprellen, die wir durch die neuen Prozesse erst gewinnen wollen.',
      ],
      explain:
        'Die Prozessoptimierungen aus Kapitel 2 sind nur nutzbar, wenn Gäste ihnen vertrauen — ein Datenleck würde genau die digital-affine junge Zielgruppe verprellen, die damit gewonnen werden soll.',
      merksatz: 'Kein Eigenbau bei Zahlungen/Daten — etablierte, zertifizierte Drittanbieter nutzen.',
      svg: `<svg viewBox="0 0 900 260" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrFlow" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto">
        <path d="M0,0 L9,4.5 L0,9 z" fill="#5a6079"/>
      </marker>
    </defs>
    <rect x="10" y="70" width="150" height="110" rx="10" fill="#1b1e2b" stroke="#2c3146" stroke-width="1.5"/>
    <text x="85" y="115" text-anchor="middle" font-size="12" font-weight="bold" fill="#eceef5">GAST</text>
    <text x="85" y="135" text-anchor="middle" font-size="10" fill="#9aa0b4">nutzt QR-Bestellung</text>
    <text x="85" y="150" text-anchor="middle" font-size="10" fill="#9aa0b4">oder Reservierung</text>
    <line x1="160" y1="125" x2="200" y2="125" stroke="#5a6079" stroke-width="2" marker-end="url(#arrFlow)"/>

    <rect x="200" y="60" width="190" height="130" rx="10" fill="#122a2b" stroke="#34d3c4" stroke-width="2"/>
    <text x="295" y="90" text-anchor="middle" font-size="12" font-weight="bold" fill="#34d3c4">INTERAKTION</text>
    <text x="215" y="115" font-size="10" fill="#eceef5">QR-Bestellsystem am Tisch</text>
    <text x="215" y="132" font-size="10" fill="#eceef5">Reservierungs-/Slot-System</text>
    <text x="215" y="149" font-size="10" fill="#eceef5">für Spielzonen</text>
    <line x1="390" y1="125" x2="430" y2="125" stroke="#5a6079" stroke-width="2" marker-end="url(#arrFlow)"/>

    <rect x="430" y="60" width="190" height="130" rx="10" fill="#3a2a12" stroke="#ffb020" stroke-width="2"/>
    <text x="525" y="90" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffb020">VERARBEITETE DATEN</text>
    <text x="445" y="115" font-size="10" fill="#eceef5">Name/Kontakt (Reservierung)</text>
    <text x="445" y="132" font-size="10" fill="#eceef5">ggf. Zahlungsdaten</text>
    <text x="445" y="149" font-size="10" fill="#eceef5">(Self-Service-Bestellung)</text>
    <line x1="620" y1="125" x2="660" y2="125" stroke="#5a6079" stroke-width="2" marker-end="url(#arrFlow)"/>

    <rect x="660" y="20" width="230" height="220" rx="10" fill="#2a1414" stroke="#f87171" stroke-width="2"/>
    <text x="775" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="#f87171">SCHUTZMASSNAHMEN</text>
    <text x="675" y="75" font-size="10" fill="#eceef5">Datensparsamkeit + verschlüsselte</text>
    <text x="675" y="92" font-size="10" fill="#eceef5">Speicherung statt Eigenentwicklung</text>
    <text x="675" y="115" font-size="10" fill="#eceef5">Klares Löschkonzept +</text>
    <text x="675" y="132" font-size="10" fill="#eceef5">einfaches Verarbeitungsverzeichnis</text>
    <text x="675" y="155" font-size="10" fill="#eceef5">PCI-DSS-konformer</text>
    <text x="675" y="172" font-size="10" fill="#eceef5">Zahlungsdienstleister</text>
    <text x="675" y="195" font-size="10" fill="#eceef5">WLAN-Trennung Gäste-/</text>
    <text x="675" y="212" font-size="10" fill="#eceef5">Verwaltungsnetz</text>
  </svg>`,
    },
  ],
}
