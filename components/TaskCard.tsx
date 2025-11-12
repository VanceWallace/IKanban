'use client'

import { Task } from '@/lib/types'
import { Trash2, MessageSquare, ChevronRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

interface TaskCardProps {
  task: Task
  isDragging?: boolean
  onDelete: () => void
  onEdit: () => void
  onGeneratePrompt?: () => void
}

export function TaskCard({
  task,
  isDragging = false,
  onDelete,
  onEdit,
  onGeneratePrompt,
}: TaskCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className={clsx(
        'card-base p-4 cursor-grab active:cursor-grabbing group',
        isDragging && 'opacity-50 scale-105 shadow-card-lg'
      )}
    >
      {/* Delete Button - Hidden by default, shown on hover */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="p-1.5 hover:bg-red-100 rounded-button transition-smooth text-red-500"
          title="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Task Title */}
      <h3 className="font-semibold text-gray-800 pr-6 mb-2 text-sm leading-tight">
        {task.title}
      </h3>

      {/* Task Description */}
      {task.description && (
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Task Footer */}
      <div className="flex items-center justify-between">
        {/* Notes indicator */}
        {task.notes.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded-full">
            <MessageSquare size={12} />
            <span>{task.notes.length}</span>
          </div>
        )}
        {!task.notes.length && <div />}

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* AI Generate Button */}
          {onGeneratePrompt && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onGeneratePrompt()
              }}
              className="flex items-center gap-1 text-xs font-medium text-purple-600 hover:text-purple-700 opacity-0 group-hover:opacity-100 transition-all hover:gap-1.5"
              title="Generate AI prompt"
            >
              <Sparkles size={14} />
              AI
            </button>
          )}

          {/* Edit Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onEdit()
            }}
            className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition-all hover:gap-2"
          >
            Edit
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
