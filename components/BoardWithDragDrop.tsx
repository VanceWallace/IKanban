'use client'

import { useState, useCallback, useMemo } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { ColumnComponent } from './ColumnComponent'
import { TaskModal } from './TaskModal'
import { useBoard } from '@/lib/hooks/useBoard'
import { Task, ColorOption } from '@/lib/types'
import { Plus, Settings, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function BoardWithDragDrop() {
  const {
    boardState,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks,
    addColumn,
    deleteColumn,
    updateColumn,
  } = useBoard()

  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAddingColumn, setIsAddingColumn] = useState(false)
  const [newColumnTitle, setNewColumnTitle] = useState('')
  const [activeId, setActiveId] = useState<string | null>(null)
  const [generatingPromptFor, setGeneratingPromptFor] = useState<string | null>(null)

  // Configure drag sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      distance: 8, // Drag distance threshold
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    // Find which column the task is being dragged over
    let targetColumnId: string | null = null
    let targetIndex = 0

    // Check if we're dragging over a column
    if (boardState.columns[overId]) {
      targetColumnId = overId
      targetIndex = boardState.columns[overId].tasks.length
    }
    // Check if we're dragging over a task
    else if (boardState.tasks[overId]) {
      const targetTask = boardState.tasks[overId]
      // Find which column contains this task
      targetColumnId = Object.keys(boardState.columns).find((colId) =>
        boardState.columns[colId].tasks.includes(overId)
      )
      if (targetColumnId) {
        targetIndex = boardState.columns[targetColumnId].tasks.indexOf(overId)
      }
    }

    if (targetColumnId && boardState.tasks[activeId]) {
      // Find current column
      const currentColumnId = Object.keys(boardState.columns).find((colId) =>
        boardState.columns[colId].tasks.includes(activeId)
      )

      if (currentColumnId && currentColumnId !== targetColumnId) {
        moveTask(activeId, currentColumnId, targetColumnId, targetIndex)
      } else if (currentColumnId === targetColumnId) {
        // Reorder within same column
        const tasks = [...boardState.columns[targetColumnId].tasks]
        const fromIndex = tasks.indexOf(activeId)
        tasks.splice(fromIndex, 1)
        tasks.splice(targetIndex, 0, activeId)
        reorderTasks(targetColumnId, tasks)
      }
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null)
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

  const handleGeneratePrompt = useCallback(async (task: Task) => {
    setGeneratingPromptFor(task.id)

    try {
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: task.title }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to generate prompt')
      }

      const data = await response.json()

      // Update the task with the generated prompt in the description
      updateTask(task.id, {
        ...task,
        description: data.prompt,
      })

      // Show success notification (you could add a toast here)
      alert('AI prompt generated successfully! Check the card description.')
    } catch (error) {
      console.error('Error generating prompt:', error)
      alert(error instanceof Error ? error.message : 'Failed to generate prompt')
    } finally {
      setGeneratingPromptFor(null)
    }
  }, [updateTask])

  const columns = Object.values(boardState.columns).sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  )

  const columnIds = useMemo(() => columns.map((col) => col.id), [columns])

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
          <button className="p-3 hover:bg-white/50 rounded-full transition-smooth text-gray-700 hover:text-gray-900">
            <Settings size={24} />
          </button>
        </div>
      </motion.div>

      {/* Board Container with Drag Context */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-min">
            {/* Columns */}
            <SortableContext items={columnIds} strategy={verticalListSortingStrategy}>
              <AnimatePresence mode="popLayout">
                {columns.map((column) => (
                  <motion.div
                    key={column.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ColumnComponentWithDnd
                      column={column}
                      tasks={column.tasks
                        .map((taskId) => boardState.tasks[taskId])
                        .filter(Boolean)}
                      columnColor={column.color}
                      onAddTask={addTask}
                      onDeleteTask={deleteTask}
                      onEditTask={handleEditTask}
                      onGeneratePrompt={handleGeneratePrompt}
                      onDeleteColumn={deleteColumn}
                      onRenameColumn={(columnId, newTitle) =>
                        updateColumn(columnId, { title: newTitle })
                      }
                      isDragActive={activeId !== null}
                      activeId={activeId}
                      generatingPromptFor={generatingPromptFor}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </SortableContext>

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
      </DndContext>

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

// Column component with drag-drop support
function ColumnComponentWithDnd({
  column,
  tasks,
  onAddTask,
  onDeleteTask,
  onEditTask,
  onGeneratePrompt,
  onDeleteColumn,
  onRenameColumn,
  columnColor,
  isDragActive,
  activeId,
  generatingPromptFor,
}: any) {
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const [isRenaming, setIsRenaming] = useState(false)
  const [newTitle, setNewTitle] = useState(column.title)

  const taskIds = useMemo(() => tasks.map((t: Task) => t.id), [tasks])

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

  const borderColorClass = {
    pink: 'border-pink-400',
    purple: 'border-purple-400',
    blue: 'border-blue-400',
    green: 'border-green-400',
    yellow: 'border-yellow-400',
    orange: 'border-orange-400',
    red: 'border-red-400',
  }[columnColor] || 'border-blue-400'

  return (
    <div className="flex flex-col w-80 flex-shrink-0 max-h-[calc(100vh-120px)]">
      {/* Column Header */}
      <div className={`rounded-t-card bg-white p-4 mb-0 border-l-4 ${borderColorClass}`}>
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

          {/* Task count */}
          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Tasks Container */}
      <SortableContext
        items={taskIds}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex-1 overflow-y-auto bg-gray-50 rounded-b-card px-4 py-3 space-y-3 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {tasks.map((task: Task) => (
              <DraggableTaskCard
                key={task.id}
                task={task}
                isDragging={activeId === task.id}
                onDelete={() => onDeleteTask(task.id)}
                onEdit={() => onEditTask(task)}
                onGeneratePrompt={() => onGeneratePrompt(task)}
                isGenerating={generatingPromptFor === task.id}
              />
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
      </SortableContext>
    </div>
  )
}

// Draggable Task Card
function DraggableTaskCard({
  task,
  isDragging,
  onDelete,
  onEdit,
  onGeneratePrompt,
  isGenerating,
}: {
  task: Task
  isDragging: boolean
  onDelete: () => void
  onEdit: () => void
  onGeneratePrompt?: () => void
  isGenerating?: boolean
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className={`card-base p-4 cursor-grab active:cursor-grabbing group ${
        isDragging ? 'opacity-50 scale-105 shadow-card-lg' : ''
      }`}
    >
      {/* Delete Button */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="p-1.5 hover:bg-red-100 rounded-button transition-smooth text-red-500"
        >
          <svg
            size={16}
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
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
              disabled={isGenerating}
              className="flex items-center gap-1 text-xs font-medium text-purple-600 hover:text-purple-700 opacity-0 group-hover:opacity-100 transition-all hover:gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              title={isGenerating ? 'Generating...' : 'Generate AI prompt'}
            >
              <Sparkles size={14} className={isGenerating ? 'animate-spin' : ''} />
              {isGenerating ? 'AI...' : 'AI'}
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
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// Simple message square icon since lucide-react might not be available
function MessageSquare({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
  )
}
