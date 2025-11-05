import { Board, Card, Column, Note } from './types'

const BOARD_STORAGE_KEY = 'kanban-board'

export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export const initializeBoard = (): Board => {
  return {
    id: generateId(),
    columns: [
      {
        id: generateId(),
        title: 'TODO',
        cardIds: [],
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        title: 'In Progress',
        cardIds: [],
        createdAt: new Date().toISOString(),
      },
      {
        id: generateId(),
        title: 'Completed',
        cardIds: [],
        createdAt: new Date().toISOString(),
      },
    ],
    cards: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

export const loadBoard = (): Board => {
  if (typeof window === 'undefined') {
    return initializeBoard()
  }

  try {
    const stored = localStorage.getItem(BOARD_STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Failed to load board from storage:', error)
  }

  return initializeBoard()
}

export const saveBoard = (board: Board): void => {
  if (typeof window === 'undefined') return

  try {
    board.updatedAt = new Date().toISOString()
    localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(board))
  } catch (error) {
    console.error('Failed to save board to storage:', error)
  }
}

export const createCard = (columnId: string, title: string): Card => {
  return {
    id: generateId(),
    title,
    notes: [],
    createdAt: new Date().toISOString(),
    columnId,
  }
}

export const createColumn = (title: string): Column => {
  return {
    id: generateId(),
    title,
    cardIds: [],
    createdAt: new Date().toISOString(),
  }
}

export const addNoteToCard = (card: Card, noteText: string): Note => {
  const note: Note = {
    id: generateId(),
    text: noteText,
    createdAt: new Date().toISOString(),
  }
  card.notes.push(note)
  return note
}

export const removeNoteFromCard = (card: Card, noteId: string): void => {
  card.notes = card.notes.filter((n) => n.id !== noteId)
}

export const updateNoteInCard = (
  card: Card,
  noteId: string,
  newText: string
): void => {
  const note = card.notes.find((n) => n.id === noteId)
  if (note) {
    note.text = newText
  }
}
