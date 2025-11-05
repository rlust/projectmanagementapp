'use client'

import { Column as ColumnType, Card as CardType } from '@/lib/types'
import { Card } from './Card'
import { motion } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'

interface ColumnProps {
  column: ColumnType
  cards: CardType[]
  onAddCard: (columnId: string) => void
  onEditCard: (card: CardType) => void
  onDeleteCard: (cardId: string) => void
  onDeleteColumn: (columnId: string) => void
}

export function Column({
  column,
  cards,
  onAddCard,
  onEditCard,
  onDeleteCard,
  onDeleteColumn,
}: ColumnProps) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  })

  return (
    <motion.div
      ref={setNodeRef}
      layout
      className="flex flex-col h-full bg-gradient-to-b from-neo-dark to-gray-900 border-4 border-neo-black rounded-lg p-4 shadow-neo hover:shadow-neo-lg transition-shadow duration-300"
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b-3 border-neo-black">
        <h2 className="font-bold text-lg text-neo-yellow text-shadow">
          {column.title}
        </h2>
        <div className="flex items-center gap-2">
          <span className="bg-neo-yellow text-neo-black px-2 py-1 rounded font-bold text-xs">
            {cards.length}
          </span>
          {column.title !== 'TODO' &&
            column.title !== 'In Progress' &&
            column.title !== 'Completed' && (
              <button
                onClick={() => onDeleteColumn(column.id)}
                className="p-1 text-neo-red hover:bg-neo-red hover:text-white rounded transition-colors"
                title="Delete column"
              >
                <Trash2 size={16} />
              </button>
            )}
        </div>
      </div>

      {/* Cards Container */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {cards.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              className="flex items-center justify-center h-32 text-neo-yellow opacity-50"
            >
              <p className="text-sm font-semibold">No cards yet</p>
            </motion.div>
          ) : (
            cards.map((card) => (
              <Card
                key={card.id}
                card={card}
                onEdit={onEditCard}
                onDelete={onDeleteCard}
              />
            ))
          )}
        </SortableContext>
      </div>

      {/* Add Card Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onAddCard(column.id)}
        className="
          w-full
          mt-4
          pt-3
          border-t-3
          border-neo-black
          flex
          items-center
          justify-center
          gap-2
          py-3
          bg-neo-yellow
          text-neo-black
          font-bold
          rounded-lg
          hover:bg-yellow-400
          active:scale-95
          transition-all
          duration-200
          group
        "
      >
        <Plus size={18} className="group-hover:rotate-90 transition-transform" />
        Add Card
      </motion.button>
    </motion.div>
  )
}
