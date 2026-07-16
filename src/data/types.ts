export interface Diagram {
  id: string
  number: number
  title: string
  subtitle: string
  bullets: string[]
  exam: string[]
  explain: string
  merksatz: string
  examTip?: string
  svg: string
}

export interface Chapter {
  id: string
  number: number
  title: string
  short: string
  color: string
  diagrams: Diagram[]
}
