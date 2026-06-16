import { STORAGE_KEYS } from '@/constants/storage'
import { getStorageItem, setStorageItem } from '@/lib/localStorage'
import type { StoredUser } from '@/types/storage.types'

function getUsers(): StoredUser[] {
  return getStorageItem<StoredUser[]>(STORAGE_KEYS.USERS, [])
}

function saveUsers(users: StoredUser[]): void {
  setStorageItem(STORAGE_KEYS.USERS, users)
}

export function createUserId(): string {
  return `usr_${crypto.randomUUID().replace(/-/g, '')}`
}

export const userStorageService = {
  getAll(): StoredUser[] {
    return getUsers()
  },

  findByEmail(email: string): StoredUser | undefined {
    const normalized = email.trim().toLowerCase()
    const user = getUsers().find((u) => u.email.toLowerCase() === normalized)
    if (!user) return undefined
    return { ...user, emailVerified: user.emailVerified ?? false }
  },

  findById(id: string): StoredUser | undefined {
    const user = getUsers().find((u) => u.id === id)
    if (!user) return undefined
    return { ...user, emailVerified: user.emailVerified ?? false }
  },

  markEmailVerified(userId: string): StoredUser {
    const users = getUsers().map((user) =>
      user.id === userId ? { ...user, emailVerified: true } : user,
    )
    const updated = users.find((user) => user.id === userId)
    if (!updated) throw new Error('User not found')
    saveUsers(users)
    return { ...updated, emailVerified: true }
  },

  create(
    user: Omit<StoredUser, 'id' | 'createdAt' | 'emailVerified'> & { id?: string },
  ): StoredUser {
    const existing = this.findByEmail(user.email)
    if (existing) {
      throw new Error('An account with this email already exists')
    }

    const newUser: StoredUser = {
      id: user.id ?? createUserId(),
      name: user.name.trim(),
      email: user.email.trim().toLowerCase(),
      password: user.password,
      emailVerified: false,
      createdAt: new Date().toISOString(),
    }

    saveUsers([...getUsers(), newUser])
    return newUser
  },
}
