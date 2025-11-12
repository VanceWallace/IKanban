'use client'

import { useState, useEffect, useCallback } from 'react'
import { BoardState, Column, Task, ColorOption } from '../types'

const STORAGE_KEY = 'ikanban-board-state'

const defaultBoardState: BoardState = {
  columns: {
    'todo': {
      id: 'todo',
      title: 'TODO',
      color: 'pink',
      tasks: [],
      createdAt: new Date().toISOString(),
    },
    'in-progress': {
      id: 'in-progress',
      title: 'In Progress',
      color: 'purple',
      tasks: [],
      createdAt: new Date().toISOString(),
    },
    'completed': {
      id: 'completed',
      title: 'Completed',
      color: 'green',
      tasks: [],
      createdAt: new Date().toISOString(),
    },
  },
  tasks: {},
}

export function useBoard() {
  const [boardState, setBoardState] = useState<BoardState>(defaultBoardState)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setBoardState(parsed)
      }
    } catch (error) {
      console.error('Failed to load board state:', error)
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage
  useEffect(() => {
    if (!isLoaded) return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(boardState))
    } catch (error) {
      console.error('Failed to save board state:', error)
    }
  }, [boardState, isLoaded])

  const addTask = useCallback(
    (columnId: string, title: string, description = '') => {
      const taskId = `task-${Date.now()}`
      const newTask: Task = {
        id: taskId,
        title,
        description,
        notes: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      setBoardState((prev) => ({
        ...prev,
        tasks: {
          ...prev.tasks,
          [taskId]: newTask,
        },
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            tasks: [...prev.columns[columnId].tasks, taskId],
          },
        },
      }))

      return taskId
    },
    []
  )

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setBoardState((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [taskId]: {
          ...prev.tasks[taskId],
          ...updates,
          updatedAt: new Date().toISOString(),
        },
      },
    }))
  }, [])

  const deleteTask = useCallback((taskId: string) => {
    setBoardState((prev) => {
      const newTasks = { ...prev.tasks }
      delete newTasks[taskId]

      const newColumns = { ...prev.columns }
      Object.keys(newColumns).forEach((colId) => {
        newColumns[colId] = {
          ...newColumns[colId],
          tasks: newColumns[colId].tasks.filter((id) => id !== taskId),
        }
      })

      return {
        ...prev,
        tasks: newTasks,
        columns: newColumns,
      }
    })
  }, [])

  const moveTask = useCallback(
    (
      taskId: string,
      fromColumnId: string,
      toColumnId: string,
      newIndex: number
    ) => {
      setBoardState((prev) => {
        const fromColumn = prev.columns[fromColumnId]
        const toColumn = prev.columns[toColumnId]

        const fromTasks = fromColumn.tasks.filter((id) => id !== taskId)
        const toTasks = [...toColumn.tasks]
        toTasks.splice(newIndex, 0, taskId)

        return {
          ...prev,
          columns: {
            ...prev.columns,
            [fromColumnId]: {
              ...fromColumn,
              tasks: fromTasks,
            },
            [toColumnId]: {
              ...toColumn,
              tasks: toTasks,
            },
          },
        }
      })
    },
    []
  )

  const reorderTasks = useCallback(
    (columnId: string, tasks: string[]) => {
      setBoardState((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            tasks,
          },
        },
      }))
    },
    []
  )

  const addColumn = useCallback(
    (title: string, color: ColorOption = 'blue') => {
      const columnId = `column-${Date.now()}`
      const newColumn: Column = {
        id: columnId,
        title,
        color,
        tasks: [],
        createdAt: new Date().toISOString(),
      }

      setBoardState((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [columnId]: newColumn,
        },
      }))

      return columnId
    },
    []
  )

  const deleteColumn = useCallback((columnId: string) => {
    setBoardState((prev) => {
      const newColumns = { ...prev.columns }
      const column = newColumns[columnId]

      delete newColumns[columnId]

      // Delete all tasks in the column
      const newTasks = { ...prev.tasks }
      column.tasks.forEach((taskId) => {
        delete newTasks[taskId]
      })

      return {
        ...prev,
        columns: newColumns,
        tasks: newTasks,
      }
    })
  }, [])

  const updateColumn = useCallback(
    (columnId: string, updates: Partial<Column>) => {
      setBoardState((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            ...updates,
          },
        },
      }))
    },
    []
  )

  return {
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
  }
}
