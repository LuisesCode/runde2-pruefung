import { useMemo, useState } from 'react'
import { chapters, totalDiagramCount } from '../data'

export function Sidebar({
  activeId,
  doneIds,
  isOpen,
  onClose,
  onNavigate,
}: {
  activeId: string | null
  doneIds: string[]
  isOpen: boolean
  onClose: () => void
  onNavigate: (id: string) => void
}) {
  const [query, setQuery] = useState('')

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return chapters
    return chapters
      .map((c) => ({
        ...c,
        diagrams: c.diagrams.filter(
          (d) => d.title.toLowerCase().includes(q) || d.subtitle.toLowerCase().includes(q),
        ),
      }))
      .filter((c) => c.diagrams.length > 0)
  }, [query])

  return (
    <>
      {isOpen && <div className="sidebar-scrim" onClick={onClose} />}
      <aside className={`sidebar${isOpen ? ' sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <span className="sidebar__brand-mark">R2</span>
          <div>
            <div className="sidebar__brand-name">RUNDE 2</div>
            <div className="sidebar__brand-sub">Prüfungsvorbereitung</div>
          </div>
        </div>

        <div className="sidebar__progress">
          <div className="sidebar__progress-label">
            <span>Fortschritt</span>
            <span className="mono">
              {doneIds.length}/{totalDiagramCount}
            </span>
          </div>
          <div className="sidebar__progress-track">
            <div
              className="sidebar__progress-fill"
              style={{ width: `${(doneIds.length / totalDiagramCount) * 100}%` }}
            />
          </div>
        </div>

        <input
          className="sidebar__search"
          type="search"
          placeholder="Diagramme durchsuchen…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Diagramme durchsuchen"
        />

        <nav className="sidebar__nav">
          {filteredChapters.map((chapter) => (
            <div key={chapter.id} className="sidebar__group">
              <h4 className="sidebar__group-title" style={{ color: `var(--${chapter.color})` }}>
                Kap. {chapter.number} — {chapter.short}
              </h4>
              {chapter.diagrams.map((d) => (
                <button
                  key={d.id}
                  className={`sidebar__link${activeId === d.id ? ' sidebar__link--active' : ''}`}
                  onClick={() => onNavigate(d.id)}
                >
                  <span
                    className={`sidebar__link-check${doneIds.includes(d.id) ? ' sidebar__link-check--done' : ''}`}
                  />
                  <span className="mono sidebar__link-num">{d.number}.</span>
                  <span className="sidebar__link-title">{d.title}</span>
                </button>
              ))}
            </div>
          ))}
          <button
            className={`sidebar__link sidebar__link--cheat${activeId === 'cheat' ? ' sidebar__link--active' : ''}`}
            onClick={() => onNavigate('cheat')}
          >
            Cheat-Sheet
          </button>
        </nav>
      </aside>
    </>
  )
}
