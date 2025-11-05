'use client'

import { Card as CardType } from '@/lib/types'
import { motion } from 'framer-motion'
import { Edit2, Trash2 } from 'lucide-react'
import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'

interface CardProps {
  card: CardType
  onEdit: (card: CardType) => void
  onDelete: (cardId: string) => void
}

export function Card({ card, onEdit, onDelete }: CardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      whileHover={{ y: -4 }}
      whileDrag={{ scale: 1.08, rotate: 3, boxShadow: '0 25px 50px rgba(255, 102, 102, 0.4)' }}
      {...listeners}
      {...attributes}
      className={`
        bg-neo-white
        border-4 border-neo-black
        p-4
        cursor-grab
        active:cursor-grabbing
        rounded-lg
        shadow-neo
        hover:shadow-neo-lg
        transition-all
        duration-200
        group
        ${isDragging ? 'ring-4 ring-neo-red' : ''}
      `}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-bold text-sm text-neo-black flex-1 break-words">
          {card.title}
        </h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onEdit(card)
            }}
            className="p-1.5 bg-neo-blue text-white rounded hover:bg-blue-600 transition-colors"
            title="Edit card"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(card.id)
            }}
            className="p-1.5 bg-neo-red text-white rounded hover:bg-red-600 transition-colors"
            title="Delete card"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {card.notes.length > 0 && (
        <div className="space-y-2 border-t-2 border-neo-black pt-2">
          {card.notes.slice(0, 2).map((note) => (
            <p
              key={note.id}
              className="text-xs text-gray-700 line-clamp-2 leading-tight"
            >
              {note.text}
            </p>
          ))}
          {card.notes.length > 2 && (
            <p className="text-xs text-gray-500 font-semibold">
              +{card.notes.length - 2} more note{card.notes.length - 2 > 1 ? 's' : ''}
            </p>
          )}
        </div>
      )}
    </motion.div>
  )
}
