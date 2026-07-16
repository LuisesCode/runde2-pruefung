import { useNavigate } from 'react-router-dom'
import { chapters, totalDiagramCount } from '../data'
import { useProgress } from '../hooks/useProgress'

export default function Intro() {
  const navigate = useNavigate()
  const { count } = useProgress()

  const goToChapter = (id: string) => {
    navigate('/lernen')
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
      }, 50)
    })
  }

  return (
    <div className="intro">
      <div className="intro__glow" aria-hidden="true" />
      <div className="intro__content">
        <span className="intro__eyebrow">Case Study · Strategisches Management · HWR Berlin</span>
        <h1 className="intro__title">
          RUNDE <span className="intro__title-accent">2</span>
        </h1>
        <p className="intro__tagline">
          Die Bar, in der Kneipenabend und Spieleabend sich die Woche teilen. Diagramme zu allen Kapiteln,
          ein roter Faden — deine interaktive Prüfungsvorbereitung.
        </p>

        <div className="intro__cta-row">
          <button className="intro__cta" onClick={() => navigate('/lernen')}>
            {count > 0 ? 'Weiterlernen' : 'Los geht’s'}
          </button>
          {count > 0 && (
            <span className="intro__cta-progress mono">
              {count}/{totalDiagramCount} bereits gelernt
            </span>
          )}
        </div>

        <div className="intro__chapters">
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              className="intro__chapter-card"
              style={{ ['--accent' as string]: `var(--${chapter.color})` }}
              onClick={() => goToChapter(chapter.diagrams[0].id)}
            >
              <span className="intro__chapter-num mono">{String(chapter.number).padStart(2, '0')}</span>
              <span className="intro__chapter-title">{chapter.title}</span>
              <span className="intro__chapter-count mono">{chapter.diagrams.length} Diagramme</span>
            </button>
          ))}
        </div>

        <button className="intro__cheat-link" onClick={() => goToChapter('cheat')}>
          Direkt zum Cheat-Sheet →
        </button>
      </div>
    </div>
  )
}
