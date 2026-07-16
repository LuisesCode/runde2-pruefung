import { useState } from 'react'
import type { Diagram } from '../data'

type Tab = 'bullets' | 'exam'

export function DiagramCard({
  diagram,
  chapterColor,
  done,
  onToggleDone,
}: {
  diagram: Diagram
  chapterColor: string
  done: boolean
  onToggleDone: () => void
}) {
  const [tab, setTab] = useState<Tab | null>(null)

  return (
    <section className="diagram-card" id={diagram.id} data-diagram-id={diagram.id}>
      <header className="diagram-card__head">
        <div className="diagram-card__heading">
          <span className="diagram-card__number mono" style={{ color: `var(--${chapterColor})` }}>
            {String(diagram.number).padStart(2, '0')}
          </span>
          <div>
            <h3>{diagram.title}</h3>
            <p className="diagram-card__subtitle">{diagram.subtitle}</p>
          </div>
        </div>
        <button
          className={`done-toggle${done ? ' done-toggle--active' : ''}`}
          onClick={onToggleDone}
          aria-pressed={done}
        >
          <span className="done-toggle__dot" aria-hidden="true" />
          {done ? 'Gelernt' : 'Als gelernt markieren'}
        </button>
      </header>

      <div className="diagram-card__actions">
        <button
          className={`tab-btn${tab === 'bullets' ? ' tab-btn--active' : ''}`}
          onClick={() => setTab(tab === 'bullets' ? null : 'bullets')}
        >
          Stichpunkte
        </button>
        <button
          className={`tab-btn${tab === 'exam' ? ' tab-btn--active' : ''}`}
          onClick={() => setTab(tab === 'exam' ? null : 'exam')}
        >
          Prüfungssätze
        </button>
      </div>

      {tab === 'bullets' && (
        <div className="popup">
          <ul>
            {diagram.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      )}
      {tab === 'exam' && (
        <div className="popup">
          {diagram.exam.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      <div className="diagram-card__svg" dangerouslySetInnerHTML={{ __html: diagram.svg }} />

      <p className="diagram-card__explain" dangerouslySetInnerHTML={{ __html: diagram.explain }} />

      <div className="merksatz">
        <b>Merksatz:</b> {diagram.merksatz}
      </div>

      {diagram.examTip && (
        <div className="exam-tip">
          <b>Prüfungs-Tipp:</b> {diagram.examTip}
        </div>
      )}
    </section>
  )
}
