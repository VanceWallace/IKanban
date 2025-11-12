'use client'

import { useState, useCallback } from 'react'
import { ColumnComponent } from './ColumnComponent'
import { TaskModal } from './TaskModal'
import { useBoard } from '@/lib/hooks/useBoard'
import { Task, ColorOption } from '@/lib/types'
import { Plus, Settings } from 'lucide-react'
import { motion } from 'framer-motion'

const colorOptions: ColorOption[] = [
  'pink',
  'purple',
  'blue',
  'green',
  'yellow',
  'orange',
  'red',
]

export function Board() {
  const {
    boardState,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    addColumn,
    deleteColumn,
    updateColumn,
  } = useBoard()

  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState('')
  const [isAddingColumn, setIsAddingColumn] = useState(false)
  const [newColumnTitle, setNewColumnTitle] = useState('')

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
          <p className="mt-4 text-gray-600">Loading your board...</p>
        </div>
      </div>
    )
  }

  const handleEditTask = useCallback((task: Task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }, [])

  const handleSaveTask = useCallback(
    (updatedTask: Task) => {
      updateTask(updatedTask.id, updatedTask)
      setIsModalOpen(false)
      setEditingTask(null)
    },
    [updateTask]
  )

  const handleAddColumn = () => {
    if (newColumnTitle.trim()) {
      addColumn(newColumnTitle)
      setNewColumnTitle('')
      setIsAddingColumn(false)
    }
  }

  const columns = Object.values(boardState.columns).sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  )

  return (
    <div className="min-h-screen bg-gradient-warm py-6 px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-full mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">iKanban</h1>
            <p className="text-gray-600">
              {columns.length} columns • {Object.keys(boardState.tasks).length}{' '}
              tasks
            </p>
          </div>
          <button className="p-3 hover:bg-white/50 rounded-full transition-smooth text-gray-700">
            <Settings size={24} />
          </button>
        </div>
      </motion.div>

      {/* Board Container */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-min">
          {/* Columns */}
          {columns.map((column) => (
            <motion.div
              key={column.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ColumnComponent
                column={column}
                tasks={column.tasks
                  .map((taskId) => boardState.tasks[taskId])
                  .filter(Boolean)}
                columnColor={column.color}
                onAddTask={addTask}
                onDeleteTask={deleteTask}
                onEditTask={handleEditTask}
                onDeleteColumn={deleteColumn}
                onRenameColumn={(columnId, newTitle) =>
                  updateColumn(columnId, { title: newTitle })
                }
              />
            </motion.div>
          ))}

          {/* Add Column Button */}
          {isAddingColumn ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-80 flex-shrink-0"
            >
              <div className="bg-white rounded-card p-4 shadow-card space-y-3">
                <input
                  autoFocus
                  type="text"
                  value={newColumnTitle}
                  onChange={(e) => setNewColumnTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddColumn()
                    if (e.key === 'Escape') {
                      setIsAddingColumn(false)
                      setNewColumnTitle('')
                    }
                  }}
                  placeholder="Column title..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-button text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddColumn}
                    className="btn-primary flex-1 text-sm"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => {
                      setIsAddingColumn(false)
                      setNewColumnTitle('')
                    }}
                    className="btn-secondary flex-1 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.button
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAddingColumn(true)}
              className="w-80 flex-shrink-0 h-fit py-32 flex flex-col items-center justify-center gap-3 rounded-card bg-white/50 hover:bg-white transition-colors border-2 border-dashed border-gray-300 hover:border-primary-400 cursor-pointer"
            >
              <Plus size={32} className="text-gray-400" />
              <span className="text-gray-500 font-medium">Add a column</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Task Modal */}
      {editingTask && (
        <TaskModal
          task={editingTask}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setEditingTask(null)
          }}
          onUpdate={handleSaveTask}
        />
      )}
    </div>
  )
}
