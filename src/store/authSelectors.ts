import { isValidAuthToken } from '@/lib/auth/token'
import { sessionStorageService } from '@/services/sessionStorageService'
import type { RootState } from '@/store'

export const selectIsAuthReady = (state: RootState) => !state.auth.isInitializing

export const selectPendingVerification = (state: RootState) => state.auth.pendingVerification

export const selectNeedsEmailVerification = (state: RootState): boolean =>
  state.auth.pendingVerification !== null

export const selectIsAuthorized = (state: RootState): boolean => {
  const { isAuthenticated, token, user, pendingVerification } = state.auth
  if (pendingVerification) return false
  if (!isAuthenticated || !token || !user) return false
  if (!isValidAuthToken(token)) return false
  return sessionStorageService.isValid(token, user.id)
}
