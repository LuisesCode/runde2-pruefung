import { cheatsheet } from '../data'

export function CheatSheet() {
  return (
    <section className="cheatsheet" id="cheat" data-diagram-id="cheat">
      <h2>Cheat-Sheet — ein Satz pro Diagramm</h2>
      <p className="cheatsheet__hint">Kurz vor der Prüfung: einmal von oben nach unten durchlesen.</p>
      <ol>
        {cheatsheet.map((item, i) => (
          <li key={i}>
            <b>{item.title}:</b> {item.text}
          </li>
        ))}
      </ol>
    </section>
  )
}
