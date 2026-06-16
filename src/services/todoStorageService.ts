import { STORAGE_KEYS } from '@/constants/storage'
import { getStorageItem, setStorageItem } from '@/lib/localStorage'
import type { Todo } from '@/types/todo.types'
import type { TodosByUser } from '@/types/storage.types'

function getTodosStore(): TodosByUser {
  return getStorageItem<TodosByUser>(STORAGE_KEYS.TODOS, {})
}

function saveTodosStore(store: TodosByUser): void {
  setStorageItem(STORAGE_KEYS.TODOS, store)
}

export const todoStorageService = {
  getByUserId(userId: string): Todo[] {
    const store = getTodosStore()
    return store[userId] ? [...store[userId]] : []
  },

  saveForUser(userId: string, todos: Todo[]): void {
    const store = getTodosStore()
    store[userId] = todos
    saveTodosStore(store)
  },
}
