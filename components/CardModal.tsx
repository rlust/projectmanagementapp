'use client'

import { Card } from '@/lib/types'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Trash2 } from 'lucide-react'
import { useState, useEffect } from 'react'

interface CardModalProps {
  card: Card | null
  onClose: () => void
  onAddNote: (cardId: string, noteText: string) => void
  onDeleteNote: (cardId: string, noteId: string) => void
  onUpdateNote: (cardId: string, noteId: string, text: string) => void
  onUpdateTitle: (cardId: string, title: string) => void
}

export function CardModal({
  card,
  onClose,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  onUpdateTitle,
}: CardModalProps) {
  const [newNoteText, setNewNoteText] = useState('')
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [editingNoteText, setEditingNoteText] = useState('')
  const [title, setTitle] = useState(card?.title || '')

  // Sync title state when card changes
  useEffect(() => {
    if (card) {
      setTitle(card.title)
      setNewNoteText('')
      setEditingNoteId(null)
      setEditingNoteText('')
    }
  }, [card?.id])

  if (!card) return null

  const handleAddNote = () => {
    if (newNoteText.trim()) {
      onAddNote(card.id, newNoteText)
      setNewNoteText('')
    }
  }

  const handleSaveEdit = () => {
    if (editingNoteId && editingNoteText.trim()) {
      onUpdateNote(card.id, editingNoteId, editingNoteText)
      setEditingNoteId(null)
      setEditingNoteText('')
    }
  }

  const handleSaveTitle = () => {
    if (title.trim() !== card.title) {
      onUpdateTitle(card.id, title)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="
            bg-neo-white
            border-4
            border-neo-black
            rounded-lg
            p-6
            w-full
            max-w-md
            max-h-[90vh]
            overflow-y-auto
            shadow-neo-lg
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b-3 border-neo-black">
            <h2 className="font-bold text-lg text-neo-black">Edit Card</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-neo-red hover:text-white rounded transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Title Edit */}
          <div className="mb-4">
            <label className="block font-bold text-sm mb-2 text-neo-black">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleSaveTitle}
              className="
                w-full
                px-3
                py-2
                border-2
                border-neo-black
                rounded
                font-bold
                focus:outline-none
                focus:ring-2
                focus:ring-neo-blue
              "
            />
          </div>

          {/* Notes Section */}
          <div className="mb-4">
            <h3 className="font-bold text-sm mb-3 text-neo-black">
              Notes ({card.notes.length})
            </h3>

            {/* Notes List */}
            <div className="space-y-2 mb-3">
              {card.notes.map((note) => (
                <div
                  key={note.id}
                  className="
                    bg-neo-dark
                    border-2
                    border-neo-black
                    rounded
                    p-2
                    text-sm
                    group
                  "
                >
                  {editingNoteId === note.id ? (
                    <div className="space-y-2">
                      <textarea
                        value={editingNoteText}
                        onChange={(e) => setEditingNoteText(e.target.value)}
                        className="
                          w-full
                          px-2
                          py-1
                          border-2
                          border-neo-black
                          rounded
                          bg-neo-white
                          text-neo-black
                          focus:outline-none
                          focus:ring-2
                          focus:ring-neo-blue
                          text-xs
                        "
                        rows={2}
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveEdit}
                          className="
                            flex-1
                            bg-neo-blue
                            text-white
                            px-2
                            py-1
                            rounded
                            text-xs
                            font-bold
                            hover:bg-blue-600
                            transition-colors
                          "
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingNoteId(null)}
                          className="
                            flex-1
                            bg-gray-400
                            text-white
                            px-2
                            py-1
                            rounded
                            text-xs
                            font-bold
                            hover:bg-gray-500
                            transition-colors
                          "
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-neo-white flex-1 text-xs leading-relaxed">
                        {note.text}
                      </p>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                        <button
                          onClick={() => {
                            setEditingNoteId(note.id)
                            setEditingNoteText(note.text)
                          }}
                          className="
                            p-1
                            text-neo-blue
                            hover:bg-neo-blue
                            hover:text-white
                            rounded
                            transition-colors
                            text-xs
                          "
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDeleteNote(card.id, note.id)}
                          className="
                            p-1
                            text-neo-red
                            hover:bg-neo-red
                            hover:text-white
                            rounded
                            transition-colors
                          "
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Add Note */}
            <div className="space-y-2 border-t-2 border-neo-black pt-3">
              <textarea
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder="Add a new note..."
                className="
                  w-full
                  px-3
                  py-2
                  border-2
                  border-neo-black
                  rounded
                  text-xs
                  placeholder:text-gray-500
                  focus:outline-none
                  focus:ring-2
                  focus:ring-neo-blue
                  resize-none
                "
                rows={2}
              />
              <button
                onClick={handleAddNote}
                disabled={!newNoteText.trim()}
                className="
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-2
                  bg-neo-yellow
                  text-neo-black
                  px-3
                  py-2
                  rounded
                  font-bold
                  text-sm
                  hover:bg-yellow-400
                  disabled:opacity-50
                  disabled:cursor-not-allowed
                  transition-colors
                "
              >
                <Plus size={16} />
                Add Note
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
