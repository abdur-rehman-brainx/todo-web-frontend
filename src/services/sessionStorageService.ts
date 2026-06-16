import { STORAGE_KEYS } from '@/constants/storage'
import { getStorageItem, removeStorageItem, setStorageItem } from '@/lib/localStorage'
import { isValidAuthToken } from '@/lib/auth/token'
import type { AuthSession } from '@/types/storage.types'

export const sessionStorageService = {
  get(): AuthSession | null {
    const session = getStorageItem<AuthSession | null>(STORAGE_KEYS.SESSION, null)
    if (!session || !isValidAuthToken(session.token)) return null
    return session
  },

  set(session: AuthSession): void {
    setStorageItem(STORAGE_KEYS.SESSION, session)
    localStorage.setItem(STORAGE_KEYS.TOKEN, session.token)
  },

  clear(): void {
    removeStorageItem(STORAGE_KEYS.SESSION)
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
  },

  isValid(token: string | null, userId: string | null): boolean {
    if (!token || !userId || !isValidAuthToken(token)) return false
    const session = this.get()
    return session?.token === token && session.userId === userId
  },
}
