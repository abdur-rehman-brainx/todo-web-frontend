import type { Priority } from '@/types/todo.types'

export const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'bg-blue-100 text-blue-700' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-700' },
  { value: 'high', label: 'High', color: 'bg-red-100 text-red-700' },
]

export const getPriorityConfig = (priority: Priority) =>
  PRIORITIES.find((p) => p.value === priority) ?? PRIORITIES[0]
