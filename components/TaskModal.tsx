'use client'

import { Task } from '@/lib/types'
import { X, Plus, Trash2, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface TaskModalProps {
  task: Task
  isOpen: boolean
  onClose: () => void
  onUpdate: (task: Task) => void
}

export function TaskModal({
  task,
  isOpen,
  onClose,
  onUpdate,
}: TaskModalProps) {
  const [editedTask, setEditedTask] = useState<Task>(task)
  const [newNote, setNewNote] = useState('')

  useEffect(() => {
    setEditedTask(task)
  }, [task, isOpen])

  if (!isOpen) return null

  const handleAddNote = () => {
    if (newNote.trim()) {
      const updated = {
        ...editedTask,
        notes: [...editedTask.notes, newNote],
      }
      setEditedTask(updated)
      setNewNote('')
    }
  }

  const handleDeleteNote = (index: number) => {
    const updated = {
      ...editedTask,
      notes: editedTask.notes.filter((_, i) => i !== index),
    }
    setEditedTask(updated)
  }

  const handleSave = () => {
    onUpdate(editedTask)
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md max-h-[90vh] bg-white rounded-card shadow-card-lg z-50 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Task Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-button transition-smooth text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              value={editedTask.title}
              onChange={(e) =>
                setEditedTask({ ...editedTask, title: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-button bg-gray-50 text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-primary-400 focus:bg-white transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={editedTask.description}
              onChange={(e) =>
                setEditedTask({ ...editedTask, description: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-button bg-gray-50 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:bg-white transition-colors resize-none"
              placeholder="Add a description..."
            />
          </div>

          {/* Notes Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={18} className="text-gray-700" />
              <label className="text-sm font-medium text-gray-700">
                Notes
              </label>
              <span className="text-xs text-gray-500 ml-auto">
                {editedTask.notes.length}
              </span>
            </div>

            {/* Add Note Input */}
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddNote()
                }}
                placeholder="Add a note..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-button bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:bg-white transition-colors"
              />
              <button
                onClick={handleAddNote}
                className="px-3 py-2 bg-primary-500 text-white rounded-button hover:bg-primary-600 transition-colors text-sm font-medium flex items-center gap-1"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Notes List */}
            <div className="space-y-2">
              {editedTask.notes.length === 0 ? (
                <p className="text-sm text-gray-400 py-4 text-center">
                  No notes yet
                </p>
              ) : (
                editedTask.notes.map((note, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex items-start justify-between p-3 bg-blue-50 rounded-button group"
                  >
                    <p className="text-sm text-gray-700 flex-1 break-words">
                      {note}
                    </p>
                    <button
                      onClick={() => handleDeleteNote(index)}
                      className="ml-2 p-1 opacity-0 group-hover:opacity-100 hover:bg-red-200 rounded transition-all text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Metadata */}
          <div className="pt-4 border-t border-gray-100 space-y-1">
            <p className="text-xs text-gray-500">
              Created: {new Date(editedTask.createdAt).toLocaleDateString()}
            </p>
            <p className="text-xs text-gray-500">
              Updated: {new Date(editedTask.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex gap-2">
          <button
            onClick={onClose}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="btn-primary flex-1"
          >
            Save
          </button>
        </div>
      </motion.div>
    </>
  )
}
