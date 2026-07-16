import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { chapters } from '../data'
import { Sidebar } from '../components/Sidebar'
import { DiagramCard } from '../components/DiagramCard'
import { CheatSheet } from '../components/CheatSheet'
import { useProgress } from '../hooks/useProgress'

export default function Learn() {
  const { done, isDone, toggle, count } = useProgress()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const totalCount = chapters.reduce((n, c) => n + c.diagrams.length, 0)

  useEffect(() => {
    const elements = document.querySelectorAll('[data-diagram-id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.getAttribute('data-diagram-id'))
          }
        })
      },
      { rootMargin: '-15% 0px -75% 0px', threshold: 0 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setSidebarOpen(false)
  }

  return (
    <div className="learn">
      <Sidebar
        activeId={activeId}
        doneIds={done}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={navigate}
      />

      <div className="learn__main">
        <header className="learn__topbar">
          <button
            className="learn__menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Navigation öffnen"
          >
            <span />
            <span />
            <span />
          </button>
          <Link to="/" className="learn__topbar-brand">
            RUNDE 2
          </Link>
          <span className="learn__topbar-progress mono">
            {count}/{totalCount}
          </span>
        </header>

        <main className="learn__content">
          {chapters.map((chapter) => (
            <section key={chapter.id} className="chapter-block">
              <div className="chapter-block__divider" style={{ borderColor: `var(--${chapter.color})` }}>
                <span className="chapter-block__num mono" style={{ color: `var(--${chapter.color})` }}>
                  Kapitel {chapter.number}
                </span>
                <h2>{chapter.title}</h2>
              </div>
              {chapter.diagrams.map((d) => (
                <DiagramCard
                  key={d.id}
                  diagram={d}
                  chapterColor={chapter.color}
                  done={isDone(d.id)}
                  onToggleDone={() => toggle(d.id)}
                />
              ))}
            </section>
          ))}

          <CheatSheet />

          <footer className="learn__footer">
            <p>Runde 2 — Case Study Strategisches Management · HWR Berlin · erstellt zur Prüfungsvorbereitung</p>
            <Link to="/" className="learn__footer-link">
              ← Zurück zur Startseite
            </Link>
          </footer>
        </main>
      </div>
    </div>
  )
}
