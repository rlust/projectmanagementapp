'use client'

import { useState, useEffect, useCallback } from 'react'
import { Board, Card as CardType } from '@/lib/types'
import { Column } from './Column'
import { CardModal } from './CardModal'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  sortableKeyboardCoordinates,
  SortableContext,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable'
import {
  loadBoard,
  saveBoard,
  createCard,
  createColumn,
  addNoteToCard,
  removeNoteFromCard,
  updateNoteInCard,
} from '@/lib/storage'

export function KanbanBoard() {
  const [board, setBoard] = useState<Board | null>(null)
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null)

  // Load board on mount
  useEffect(() => {
    const loadedBoard = loadBoard()
    setBoard(loadedBoard)
  }, [])

  // Save board whenever it changes
  useEffect(() => {
    if (board) {
      saveBoard(board)
    }
  }, [board])

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const getCardsByColumnId = useCallback(
    (columnId: string): CardType[] => {
      if (!board) return []
      const column = board.columns.find((c) => c.id === columnId)
      if (!column) return []
      return column.cardIds
        .map((cardId) => board.cards[cardId])
        .filter((card) => card !== undefined)
    },
    [board]
  )

  const handleAddCard = useCallback((columnId: string) => {
    setBoard((prevBoard) => {
      if (!prevBoard) return prevBoard

      const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
      const newCard = createCard(columnId, 'New Task')

      newBoard.cards[newCard.id] = newCard
      const column = newBoard.columns.find((c) => c.id === columnId)
      if (column) {
        column.cardIds.push(newCard.id)
      }

      return newBoard
    })
  }, [])

  const handleDeleteCard = useCallback((cardId: string) => {
    setBoard((prevBoard) => {
      if (!prevBoard) return prevBoard

      const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
      const card = newBoard.cards[cardId]

      if (card) {
        const column = newBoard.columns.find((c) => c.id === card.columnId)
        if (column) {
          column.cardIds = column.cardIds.filter((id) => id !== cardId)
        }
        delete newBoard.cards[cardId]
      }

      return newBoard
    })

    if (selectedCard?.id === cardId) {
      setSelectedCard(null)
    }
  }, [selectedCard])

  const handleEditCard = useCallback((card: CardType) => {
    setSelectedCard(card)
  }, [])

  const handleUpdateCardTitle = useCallback((cardId: string, title: string) => {
    setBoard((prevBoard) => {
      if (!prevBoard) return prevBoard

      const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
      const card = newBoard.cards[cardId]
      if (card) {
        card.title = title
      }

      return newBoard
    })

    setSelectedCard((prev) => {
      if (!prev || prev.id !== cardId) return prev
      return { ...prev, title }
    })
  }, [])

  const handleAddNote = useCallback((cardId: string, noteText: string) => {
    setBoard((prevBoard) => {
      if (!prevBoard) return prevBoard

      const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
      const card = newBoard.cards[cardId]
      if (card) {
        addNoteToCard(card, noteText)
        setSelectedCard(card as CardType)
      }

      return newBoard
    })
  }, [])

  const handleDeleteNote = useCallback((cardId: string, noteId: string) => {
    setBoard((prevBoard) => {
      if (!prevBoard) return prevBoard

      const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
      const card = newBoard.cards[cardId]
      if (card) {
        removeNoteFromCard(card, noteId)
        setSelectedCard(card as CardType)
      }

      return newBoard
    })
  }, [])

  const handleUpdateNote = useCallback(
    (cardId: string, noteId: string, text: string) => {
      setBoard((prevBoard) => {
        if (!prevBoard) return prevBoard

        const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
        const card = newBoard.cards[cardId]
        if (card) {
          updateNoteInCard(card, noteId, text)
          setSelectedCard(card as CardType)
        }

        return newBoard
      })
    },
    []
  )

  const handleAddColumn = useCallback(() => {
    setBoard((prevBoard) => {
      if (!prevBoard) return prevBoard

      const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
      const newColumn = createColumn(`New Column`)

      newBoard.columns.push(newColumn)

      return newBoard
    })
  }, [])

  const handleDeleteColumn = useCallback((columnId: string) => {
    setBoard((prevBoard) => {
      if (!prevBoard) return prevBoard

      const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
      const column = newBoard.columns.find((c) => c.id === columnId)

      if (column) {
        // Delete all cards in this column
        column.cardIds.forEach((cardId) => {
          delete newBoard.cards[cardId]
        })
        // Remove the column
        newBoard.columns = newBoard.columns.filter((c) => c.id !== columnId)
      }

      return newBoard
    })
  }, [])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event

    if (!over || !board) return

    const activeId = String(active.id)
    const overId = String(over.id)

    // Find if we're dragging a card or a column
    const draggedCard = Object.values(board.cards).find((c) => c.id === activeId)

    if (draggedCard) {
      // Dragging a card
      const overColumn = board.columns.find((c) => c.id === overId)
      const overCard = Object.values(board.cards).find((c) => c.id === overId)
      const targetColumn = overColumn || (overCard ? board.columns.find((c) => c.id === overCard.columnId) : null)

      if (!targetColumn) return

      setBoard((prevBoard) => {
        if (!prevBoard) return prevBoard

        const newBoard = JSON.parse(JSON.stringify(prevBoard)) as Board
        const card = newBoard.cards[activeId]
        const currentColumn = newBoard.columns.find((c) => c.id === card.columnId)
        const target = newBoard.columns.find((c) => c.id === targetColumn.id)

        if (currentColumn && target) {
          // Remove from current column
          currentColumn.cardIds = currentColumn.cardIds.filter((id) => id !== activeId)

          // Update card's column
          card.columnId = target.id

          // Add to target column
          if (overCard) {
            const overIndex = target.cardIds.indexOf(overId)
            if (overIndex >= 0) {
              target.cardIds.splice(overIndex, 0, activeId)
            } else {
              target.cardIds.push(activeId)
            }
          } else {
            target.cardIds.push(activeId)
          }
        }

        return newBoard
      })
    }
  }, [board])

  if (!board) {
    return (
      <div className="flex items-center justify-center h-screen bg-neo-dark">
        <motion.div
          animate={{ scale: [0.9, 1, 0.9] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-neo-yellow font-bold text-xl"
        >
          Loading...
        </motion.div>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-neo-dark p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-neo-yellow mb-2 text-shadow">
            📋 Kanban Board
          </h1>
          <p className="text-neo-white opacity-75">Organize your tasks with style</p>
        </motion.div>

        <SortableContext
          items={board.columns.map((c) => c.id)}
          strategy={horizontalListSortingStrategy}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
            <AnimatePresence mode="popLayout">
              {board.columns.map((column) => (
                <motion.div
                  key={column.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  <Column
                    column={column}
                    cards={getCardsByColumnId(column.id)}
                    onAddCard={handleAddCard}
                    onEditCard={handleEditCard}
                    onDeleteCard={handleDeleteCard}
                    onDeleteColumn={handleDeleteColumn}
                  />
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Add Column Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddColumn}
              className="
                bg-neo-dark
                border-4
                border-dashed
                border-neo-yellow
                rounded-lg
                p-4
                flex
                flex-col
                items-center
                justify-center
                gap-2
                hover:border-white
                transition-colors
                duration-200
                group
              "
            >
              <Plus size={32} className="text-neo-yellow group-hover:text-white" />
              <span className="font-bold text-neo-yellow group-hover:text-white">
                Add Column
              </span>
            </motion.button>
          </div>
        </SortableContext>
      </div>

      {/* Card Modal */}
      <CardModal
        card={selectedCard}
        onClose={() => setSelectedCard(null)}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
        onUpdateNote={handleUpdateNote}
        onUpdateTitle={handleUpdateCardTitle}
      />
    </DndContext>
  )
}
