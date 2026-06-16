import { useCallback, useEffect } from 'react'
import toast from 'react-hot-toast'
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  selectFilteredTodos,
  selectTodoStats,
  setPriorityFilter,
  setSearchFilter,
  setStatusFilter,
  toggleTodoComplete,
  updateTodo,
} from '@/store/todoSlice'
import { selectIsAuthorized } from '@/store/authSelectors'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import type {
  CreateTodoPayload,
  PriorityFilter,
  StatusFilter,
  UpdateTodoPayload,
} from '@/types/todo.types'

export function useTodos() {
  const dispatch = useAppDispatch()
  const isAuthorized = useAppSelector(selectIsAuthorized)
  const userId = useAppSelector((state) => state.auth.user?.id)
  const { isLoading, error, filters } = useAppSelector((state) => state.todos)
  const filteredTodos = useAppSelector(selectFilteredTodos)
  const stats = useAppSelector(selectTodoStats)

  useEffect(() => {
    if (isAuthorized && userId) {
      dispatch(fetchTodos())
    }
  }, [dispatch, isAuthorized, userId])

  const handleCreate = useCallback(
    async (payload: CreateTodoPayload) => {
      const result = await dispatch(createTodo(payload))
      if (createTodo.fulfilled.match(result)) {
        toast.success('Todo created!')
        return true
      }
      toast.error((result.payload as string) || 'Failed to create todo')
      return false
    },
    [dispatch],
  )

  const handleUpdate = useCallback(
    async (id: string, payload: UpdateTodoPayload) => {
      const result = await dispatch(updateTodo({ id, payload }))
      if (updateTodo.fulfilled.match(result)) {
        toast.success('Todo updated!')
        return true
      }
      toast.error((result.payload as string) || 'Failed to update todo')
      return false
    },
    [dispatch],
  )

  const handleDelete = useCallback(
    async (id: string) => {
      const result = await dispatch(deleteTodo(id))
      if (deleteTodo.fulfilled.match(result)) {
        toast.success('Todo deleted!')
        return true
      }
      toast.error((result.payload as string) || 'Failed to delete todo')
      return false
    },
    [dispatch],
  )

  const handleToggle = useCallback(
    (id: string) => {
      dispatch(toggleTodoComplete(id))
    },
    [dispatch],
  )

  const updateStatusFilter = useCallback(
    (status: StatusFilter) => dispatch(setStatusFilter(status)),
    [dispatch],
  )

  const updatePriorityFilter = useCallback(
    (priority: PriorityFilter) => dispatch(setPriorityFilter(priority)),
    [dispatch],
  )

  const updateSearch = useCallback(
    (search: string) => dispatch(setSearchFilter(search)),
    [dispatch],
  )

  return {
    todos: filteredTodos,
    stats,
    isLoading,
    error,
    filters,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleToggle,
    updateStatusFilter,
    updatePriorityFilter,
    updateSearch,
  }
}
