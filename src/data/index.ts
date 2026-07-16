import { chapter1 } from './chapter1'
import { chapter2 } from './chapter2'
import { chapter3 } from './chapter3'
import { chapter4 } from './chapter4'
import { chapter5 } from './chapter5'
import { chapter6 } from './chapter6'
import type { Chapter, Diagram } from './types'

export const chapters: Chapter[] = [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6]

// Numbers are derived from final array order, so inserting/removing a diagram
// never requires manually renumbering every diagram that follows it.
let runningNumber = 1
for (const chapter of chapters) {
  for (const diagram of chapter.diagrams) {
    diagram.number = runningNumber++
  }
}

export const allDiagrams: Diagram[] = chapters.flatMap((c) => c.diagrams)

export const totalDiagramCount = allDiagrams.length

export type { Chapter, Diagram }
export { cheatsheet } from './cheatsheet'
export type { CheatItem } from './cheatsheet'
