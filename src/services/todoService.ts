import { TODO_STATUS } from '@/constants/todoStatus'
import { todoStorageService } from '@/services/todoStorageService'
import type { CreateTodoPayload, Todo, UpdateTodoPayload } from '@/types/todo.types'

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

function assertUserId(userId: string | undefined): asserts userId is string {
  if (!userId) throw new Error('You must be logged in to manage todos')
}

export const todoService = {
  async getAll(userId: string): Promise<Todo[]> {
    await delay()
    assertUserId(userId)
    return todoStorageService.getByUserId(userId)
  },

  async create(userId: string, payload: CreateTodoPayload): Promise<Todo> {
    await delay()
    assertUserId(userId)

    const todos = todoStorageService.getByUserId(userId)
    const todo: Todo = {
      id: crypto.randomUUID(),
      title: payload.title,
      description: payload.description,
      priority: payload.priority,
      status: TODO_STATUS.ACTIVE,
      dueDate: payload.dueDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const updated = [todo, ...todos]
    todoStorageService.saveForUser(userId, updated)
    return todo
  },

  async update(userId: string, id: string, payload: UpdateTodoPayload): Promise<Todo> {
    await delay()
    assertUserId(userId)

    const todos = todoStorageService.getByUserId(userId)
    const index = todos.findIndex((t) => t.id === id)
    if (index === -1) throw new Error('Todo not found')

    todos[index] = {
      ...todos[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    }

    todoStorageService.saveForUser(userId, todos)
    return todos[index]
  },

  async delete(userId: string, id: string): Promise<void> {
    await delay()
    assertUserId(userId)

    const todos = todoStorageService.getByUserId(userId)
    const updated = todos.filter((t) => t.id !== id)
    if (updated.length === todos.length) throw new Error('Todo not found')

    todoStorageService.saveForUser(userId, updated)
  },

  async toggleComplete(userId: string, id: string): Promise<Todo> {
    const todos = todoStorageService.getByUserId(userId)
    const todo = todos.find((t) => t.id === id)
    if (!todo) throw new Error('Todo not found')

    return this.update(userId, id, {
      status: todo.status === TODO_STATUS.ACTIVE ? TODO_STATUS.COMPLETED : TODO_STATUS.ACTIVE,
    })
  },
}
