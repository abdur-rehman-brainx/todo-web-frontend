import { Calendar, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/common/Badge'
import { getPriorityConfig } from '@/constants/priorities'
import { TODO_STATUS } from '@/constants/todoStatus'
import type { Todo } from '@/types/todo.types'
import { formatDate, isOverdue } from '@/utils/formatDate'
import { cn } from '@/utils/cn'

interface TodoCardProps {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (todo: Todo) => void
}

export function TodoCard({ todo, onToggle, onEdit, onDelete }: TodoCardProps) {
  const priorityConfig = getPriorityConfig(todo.priority)
  const isCompleted = todo.status === TODO_STATUS.COMPLETED
  const overdue = todo.status === TODO_STATUS.ACTIVE && isOverdue(todo.dueDate)

  return (
    <div
      className={cn(
        'group flex items-start gap-4 rounded-2xl border border-border bg-white p-4 transition-all hover:shadow-md',
        isCompleted && 'opacity-75',
      )}
    >
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={() => onToggle(todo.id)}
        className="mt-1 h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent/30"
        aria-label={`Mark "${todo.title}" as ${isCompleted ? 'incomplete' : 'complete'}`}
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className={cn(
              'font-medium text-gray-900',
              isCompleted && 'text-gray-400 line-through',
            )}
          >
            {todo.title}
          </h3>
          <Badge className={priorityConfig.color}>{priorityConfig.label}</Badge>
        </div>
        {todo.description && (
          <p
            className={cn(
              'mt-1 text-sm text-muted',
              isCompleted && 'line-through',
            )}
          >
            {todo.description}
          </p>
        )}
        {todo.dueDate && (
          <div
            className={cn(
              'mt-2 flex items-center gap-1 text-xs',
              overdue ? 'text-red-500' : 'text-muted',
            )}
          >
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(todo.dueDate)}
            {overdue && <span className="font-medium"> · Overdue</span>}
          </div>
        )}
      </div>

      <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={() => onEdit(todo)}
          className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          aria-label="Edit todo"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(todo)}
          className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500"
          aria-label="Delete todo"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
