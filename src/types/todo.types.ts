export type Priority = 'low' | 'medium' | 'high'
export type TodoStatus = 'active' | 'completed'
export type StatusFilter = 'all' | 'active' | 'completed'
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
