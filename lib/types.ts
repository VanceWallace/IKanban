export interface Task {
  id: string
  title: string
  description: string
  notes: string[]
  createdAt: string
  updatedAt: string
}

export interface Column {
  id: string
  title: string
  color: string
  tasks: string[] // Array of task IDs
  createdAt: string
}

export interface BoardState {
  columns: Record<string, Column>
  tasks: Record<string, Task>
}

export type ColorOption =
  | 'pink'
  | 'purple'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'red'

export const ColorMap: Record<ColorOption, string> = {
  pink: '#f472b6',
  purple: '#a78bfa',
  blue: '#60a5fa',
  green: '#10b981',
  yellow: '#fbbf24',
  orange: '#fb923c',
  red: '#ef4444',
}

export const ColorTailwind: Record<ColorOption, string> = {
  pink: 'border-pink-400',
  purple: 'border-purple-400',
  blue: 'border-blue-400',
  green: 'border-green-400',
  yellow: 'border-yellow-400',
  orange: 'border-orange-400',
  red: 'border-red-400',
}
