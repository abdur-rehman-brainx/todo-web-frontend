import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { Modal } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { TodoFilters } from '@/components/todo/TodoFilters'
import { TodoForm } from '@/components/todo/TodoForm'
import { TodoList } from '@/components/todo/TodoList'
import { TodoStats } from '@/components/todo/TodoStats'
import { useDebounce } from '@/hooks/useDebounce'
import { useTodos } from '@/hooks/useTodos'
import type { Todo } from '@/types/todo.types'
import type { TodoFormData } from '@/schemas/todoSchemas'

export function DashboardPage() {
  const {
    todos,
    stats,
    isLoading,
    filters,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleToggle,
    updateStatusFilter,
    updatePriorityFilter,
    updateSearch,
  } = useTodos()

  const [searchInput, setSearchInput] = useState(filters.search)
  const debouncedSearch = useDebounce(searchInput)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editTodo, setEditTodo] = useState<Todo | null>(null)
  const [deleteTodo, setDeleteTodo] = useState<Todo | null>(null)

  useEffect(() => {
    updateSearch(debouncedSearch)
  }, [debouncedSearch, updateSearch])

  useEffect(() => {
    const handleOpenAdd = () => setAddModalOpen(true)
    window.addEventListener('open-add-todo', handleOpenAdd)
    return () => window.removeEventListener('open-add-todo', handleOpenAdd)
  }, [])

  const handleCreateSubmit = async (data: TodoFormData) => {
    const success = await handleCreate({
      title: data.title,
      description: data.description,
      priority: data.priority,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
    })
    if (success) setAddModalOpen(false)
    return success
  }

  const handleEditSubmit = async (data: TodoFormData) => {
    if (!editTodo) return false
    const success = await handleUpdate(editTodo.id, {
      title: data.title,
      description: data.description,
      priority: data.priority,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
    })
    if (success) setEditTodo(null)
    return success
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTodo) return
    const success = await handleDelete(deleteTodo.id)
    if (success) setDeleteTodo(null)
  }

  return (
    <div className="space-y-6">
      <TodoStats stats={stats} />

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm lg:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-gray-900">My Todos</h2>
          <Button onClick={() => setAddModalOpen(true)} className="sm:hidden">
            Add Todo
          </Button>
        </div>

        <div className="relative mb-4 sm:hidden">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search todos..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full rounded-xl border border-border bg-gray-50 py-2 pl-9 pr-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <TodoFilters
          statusFilter={filters.status}
          priorityFilter={filters.priority}
          onStatusChange={updateStatusFilter}
          onPriorityChange={updatePriorityFilter}
        />

        <div className="mt-4">
          <TodoList
            todos={todos}
            isLoading={isLoading}
            onToggle={handleToggle}
            onEdit={setEditTodo}
            onDelete={setDeleteTodo}
            onAddTodo={() => setAddModalOpen(true)}
          />
        </div>
      </div>

      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add New Todo">
        <TodoForm
          onSubmit={handleCreateSubmit}
          onCancel={() => setAddModalOpen(false)}
        />
      </Modal>

      <Modal isOpen={!!editTodo} onClose={() => setEditTodo(null)} title="Edit Todo">
        <TodoForm
          todo={editTodo}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditTodo(null)}
        />
      </Modal>

      <Modal isOpen={!!deleteTodo} onClose={() => setDeleteTodo(null)} title="Delete Todo">
        <p className="text-sm text-muted">
          Are you sure you want to delete &quot;{deleteTodo?.title}&quot;? This action cannot be
          undone.
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" onClick={() => setDeleteTodo(null)} className="flex-1">
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm} className="flex-1">
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  )
}
