'use client'

import { useState } from 'react'
import { Column, Task } from '@/lib/types'
import { TaskCard } from './TaskCard'
import { Plus, MoreVertical, Trash2, Edit2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'

interface ColumnComponentProps {
  column: Column
  tasks: Task[]
  onAddTask: (columnId: string, title: string) => void
  onDeleteTask: (taskId: string) => void
  onEditTask: (task: Task) => void
  onDeleteColumn: (columnId: string) => void
  onRenameColumn: (columnId: string, newTitle: string) => void
  columnColor: string
}

export function ColumnComponent({
  column,
  tasks,
  onAddTask,
  onDeleteTask,
  onEditTask,
  onDeleteColumn,
  onRenameColumn,
  columnColor,
}: ColumnComponentProps) {
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const [isRenaming, setIsRenaming] = useState(false)
  const [newTitle, setNewTitle] = useState(column.title)

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(column.id, newTaskTitle)
      setNewTaskTitle('')
      setIsAddingTask(false)
    }
  }

  const handleRenameColumn = () => {
    if (newTitle.trim() && newTitle !== column.title) {
      onRenameColumn(column.id, newTitle)
      setIsRenaming(false)
    } else {
      setNewTitle(column.title)
      setIsRenaming(false)
    }
  }

  const borderColorClass = clsx(
    'border-l-4',
    columnColor === 'pink' && 'border-pink-400',
    columnColor === 'purple' && 'border-purple-400',
    columnColor === 'blue' && 'border-blue-400',
    columnColor === 'green' && 'border-green-400',
    columnColor === 'yellow' && 'border-yellow-400',
    columnColor === 'orange' && 'border-orange-400',
    columnColor === 'red' && 'border-red-400'
  )

  return (
    <div className="flex flex-col w-80 flex-shrink-0 max-h-[calc(100vh-120px)]">
      {/* Column Header */}
      <div className={clsx('rounded-t-card bg-white p-4 mb-0', borderColorClass)}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex-1">
            {isRenaming ? (
              <input
                autoFocus
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onBlur={handleRenameColumn}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleRenameColumn()
                  if (e.key === 'Escape') {
                    setNewTitle(column.title)
                    setIsRenaming(false)
                  }
                }}
                className="px-2 py-1 border border-gray-300 rounded font-semibold text-gray-800 w-full focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            ) : (
              <h2 className="font-semibold text-gray-800 text-lg">
                {column.title}
              </h2>
            )}
          </div>

          {/* Task count and menu */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {tasks.length}
            </span>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1.5 hover:bg-gray-100 rounded-button transition-smooth text-gray-500"
              >
                <MoreVertical size={16} />
              </button>

              {/* Dropdown Menu */}
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-1 bg-white rounded-card shadow-card-lg z-20 overflow-hidden"
                >
                  <button
                    onClick={() => {
                      setIsRenaming(true)
                      setShowMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left text-sm flex items-center gap-2 text-gray-700 hover:bg-gray-50 transition-smooth"
                  >
                    <Edit2 size={14} />
                    Rename
                  </button>
                  <button
                    onClick={() => {
                      onDeleteColumn(column.id)
                      setShowMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left text-sm flex items-center gap-2 text-red-600 hover:bg-red-50 transition-smooth border-t border-gray-100"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Overlay for menu */}
        {showMenu && (
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          />
        )}
      </div>

      {/* Tasks Container */}
      <div className="flex-1 overflow-y-auto bg-gray-50 rounded-b-card px-4 py-3 space-y-3 min-h-[300px]">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <div key={task.id}>
              <TaskCard
                task={task}
                onDelete={() => onDeleteTask(task.id)}
                onEdit={() => onEditTask(task)}
              />
            </div>
          ))}
        </AnimatePresence>

        {/* Add Task Section */}
        {isAddingTask ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            <input
              autoFocus
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddTask()
                if (e.key === 'Escape') {
                  setIsAddingTask(false)
                  setNewTaskTitle('')
                }
              }}
              placeholder="Task title..."
              className="w-full px-3 py-2 border border-gray-300 rounded-button bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddTask}
                className="btn-primary flex-1 text-sm"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setIsAddingTask(false)
                  setNewTaskTitle('')
                }}
                className="btn-secondary flex-1 text-sm"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            layout
            onClick={() => setIsAddingTask(true)}
            className="w-full flex items-center justify-center gap-2 py-3 text-gray-500 hover:text-primary-600 hover:bg-white rounded-button transition-smooth text-sm font-medium group"
          >
            <Plus size={18} className="group-hover:scale-110 transition-transform" />
            Add a card
          </motion.button>
        )}
      </div>
    </div>
  )
}
