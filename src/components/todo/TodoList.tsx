import { EmptyState } from '@/components/common/EmptyState'
import { Spinner } from '@/components/common/Spinner'
import type { Todo } from '@/types/todo.types'
import { TodoCard } from './TodoCard'

interface TodoListProps {
  todos: Todo[]
  isLoading: boolean
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (todo: Todo) => void
  onAddTodo: () => void
}

export function TodoList({ todos, isLoading, onToggle, onEdit, onDelete, onAddTodo }: TodoListProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" className="border-gray-300 border-t-accent" />
      </div>
    )
  }

  if (todos.length === 0) {
    return <EmptyState onAction={onAddTodo} />
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
