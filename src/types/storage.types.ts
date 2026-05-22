import type { User } from '@/types/auth.types'
import type { Todo } from '@/types/todo.types'

export interface StoredUser {
  id: string
  name: string
  email: string
  password: string
  emailVerified: boolean
  createdAt: string
}

export interface AuthSession {
  token: string
  userId: string
  user: User
}

export type TodosByUser = Record<string, Todo[]>
