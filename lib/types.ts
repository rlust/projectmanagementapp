export interface Note {
  id: string
  text: string
  createdAt: string
}

export interface Card {
  id: string
  title: string
  notes: Note[]
  createdAt: string
  columnId: string
}

export interface Column {
  id: string
  title: string
  cardIds: string[]
  createdAt: string
}

export interface Board {
  id: string
  columns: Column[]
  cards: { [key: string]: Card }
  createdAt: string
  updatedAt: string
}
