import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { todoService } from '@/services/todoService'
import { logout } from '@/store/authSlice'
import type { RootState } from '@/store'
import type {
  CreateTodoPayload,
  PriorityFilter,
  StatusFilter,
  Todo,
  TodoStats,
  UpdateTodoPayload,
} from '@/types/todo.types'
import { isOverdue } from '@/utils/formatDate'

interface TodoState {
  todos: Todo[]
  filters: {
    status: StatusFilter
    priority: PriorityFilter
    search: string
  }
  isLoading: boolean
  error: string | null
}

const initialState: TodoState = {
  todos: [],
  filters: {
    status: 'all',
    priority: 'all',
    search: '',
  },
  isLoading: false,
  error: null,
}

export const fetchTodos = createAsyncThunk(
  'todos/fetchAll',
  async (_, { getState, rejectWithValue }) => {
    try {
      const userId = (getState() as RootState).auth.user?.id
      if (!userId) throw new Error('Not authenticated')
      return await todoService.getAll(userId)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const createTodo = createAsyncThunk(
  'todos/create',
  async (payload: CreateTodoPayload, { getState, rejectWithValue }) => {
    try {
      const userId = (getState() as RootState).auth.user?.id
      if (!userId) throw new Error('Not authenticated')
      return await todoService.create(userId, payload)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const updateTodo = createAsyncThunk(
  'todos/update',
  async ({ id, payload }: { id: string; payload: UpdateTodoPayload }, { getState, rejectWithValue }) => {
    try {
      const userId = (getState() as RootState).auth.user?.id
      if (!userId) throw new Error('Not authenticated')
      return await todoService.update(userId, id, payload)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const deleteTodo = createAsyncThunk(
  'todos/delete',
  async (id: string, { getState, rejectWithValue }) => {
    try {
      const userId = (getState() as RootState).auth.user?.id
      if (!userId) throw new Error('Not authenticated')
      await todoService.delete(userId, id)
      return id
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const toggleTodoComplete = createAsyncThunk(
  'todos/toggle',
  async (id: string, { getState, rejectWithValue }) => {
    try {
      const userId = (getState() as RootState).auth.user?.id
      if (!userId) throw new Error('Not authenticated')
      return await todoService.toggleComplete(userId, id)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setStatusFilter: (state, action: PayloadAction<StatusFilter>) => {
      state.filters.status = action.payload
    },
    setPriorityFilter: (state, action: PayloadAction<PriorityFilter>) => {
      state.filters.priority = action.payload
    },
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload
    },
    clearTodoError: (state) => {
      state.error = null
    },
    resetTodos: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.isLoading = false
        state.todos = action.payload
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.todos.unshift(action.payload)
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        const index = state.todos.findIndex((t) => t.id === action.payload.id)
        if (index !== -1) state.todos[index] = action.payload
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((t) => t.id !== action.payload)
      })
      .addCase(toggleTodoComplete.fulfilled, (state, action) => {
        const index = state.todos.findIndex((t) => t.id === action.payload.id)
        if (index !== -1) state.todos[index] = action.payload
      })
      .addCase(logout, () => initialState)
  },
})

export const { setStatusFilter, setPriorityFilter, setSearchFilter, clearTodoError, resetTodos } =
  todoSlice.actions

export const selectFilteredTodos = (state: RootState): Todo[] => {
  const { todos, filters } = state.todos
  return todos.filter((todo) => {
    const matchesStatus =
      filters.status === 'all' ||
      (filters.status === 'active' && todo.status === 'active') ||
      (filters.status === 'completed' && todo.status === 'completed')
    const matchesPriority =
      filters.priority === 'all' || todo.priority === filters.priority
    const searchLower = filters.search.toLowerCase()
    const matchesSearch =
      !searchLower ||
      todo.title.toLowerCase().includes(searchLower) ||
      todo.description?.toLowerCase().includes(searchLower)
    return matchesStatus && matchesPriority && matchesSearch
  })
}

export const selectTodoStats = (state: RootState): TodoStats => {
  const { todos } = state.todos
  return {
    total: todos.length,
    active: todos.filter((t) => t.status === 'active').length,
    completed: todos.filter((t) => t.status === 'completed').length,
    overdue: todos.filter((t) => t.status === 'active' && isOverdue(t.dueDate)).length,
  }
}

export default todoSlice.reducer
