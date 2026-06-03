import { TODO_STATUS } from '@/constants/todoStatus'
import type { StatusFilter } from '@/types/todo.types'

export const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: TODO_STATUS.ACTIVE, label: 'Active' },
  { value: TODO_STATUS.COMPLETED, label: 'Completed' },
]
