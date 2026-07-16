import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'runde2-progress'

function readStored(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function useProgress() {
  const [done, setDone] = useState<string[]>(() => readStored())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done))
  }, [done])

  const toggle = useCallback((id: string) => {
    setDone((prev) => (prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]))
  }, [])

  const isDone = useCallback((id: string) => done.includes(id), [done])

  const reset = useCallback(() => setDone([]), [])

  return { done, isDone, toggle, reset, count: done.length }
}
