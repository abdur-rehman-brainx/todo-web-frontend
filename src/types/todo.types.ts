import type { TodoStatus } from '@/constants/todoStatus'

export type { TodoStatus }

export type Priority = 'low' | 'medium' | 'high'
export type StatusFilter = 'all' | TodoStatus
export type PriorityFilter = 'all' | Priority

export interface Todo {
  id: string
  title: string
  description?: string
  priority: Priority
  status: TodoStatus
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export interface CreateTodoPayload {
  title: string
  description?: string
  priority: Priority
  dueDate?: string
}

export interface UpdateTodoPayload extends Partial<CreateTodoPayload> {
  status?: TodoStatus
}

export interface TodoFilters {
  status: StatusFilter
  priority: PriorityFilter
  search: string
}

export interface TodoStats {
  total: number
  active: number
  completed: number
  overdue: number
}
