import { generateAuthToken } from '@/lib/auth/token'
import { sessionStorageService } from '@/services/sessionStorageService'
import { userStorageService } from '@/services/userStorageService'
import type {
  AuthResponse,
  ForgotPasswordPayload,
  LoginCredentials,
  ResetPasswordPayload,
  SignupCredentials,
  User,
  VerifyEmailPayload,
} from '@/types/auth.types'

const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms))

function toPublicUser(stored: { id: string; name: string; email: string }): User {
  return {
    id: stored.id,
    name: stored.name,
    email: stored.email,
  }
}

function createAuthResponse(
  stored: { id: string; name: string; email: string },
  options?: { persistSession?: boolean },
): AuthResponse {
  const user = toPublicUser(stored)
  const token = generateAuthToken(stored.id)

  if (options?.persistSession !== false) {
    sessionStorageService.set({ token, userId: user.id, user })
  }

  return { user, token }
}

function createPendingAuthResponse(stored: {
  id: string
  name: string
  email: string
}): AuthResponse {
  const user = toPublicUser(stored)
  const token = generateAuthToken(stored.id)
  return { user, token, requiresVerification: true }
}

function isUserVerified(stored: { emailVerified?: boolean }): boolean {
  return stored.emailVerified === true
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay()

    const stored = userStorageService.findByEmail(credentials.email)
    if (!stored) {
      throw new Error('No account found with this email. Please sign up first.')
    }

    if (stored.password !== credentials.password) {
      throw new Error('Incorrect password. Please try again.')
    }

    if (!isUserVerified(stored)) {
      return createPendingAuthResponse(stored)
    }

    return createAuthResponse(stored)
  },

  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    await delay()

    const stored = userStorageService.create({
      name: credentials.name,
      email: credentials.email,
      password: credentials.password,
    })

    return createPendingAuthResponse(stored)
  },

  async verifyEmail(payload: VerifyEmailPayload): Promise<AuthResponse> {
    await delay(400)

    if (!payload.code?.trim()) {
      throw new Error('Please enter a verification code')
    }

    const stored = userStorageService.findById(payload.userId)
    if (!stored) {
      throw new Error('Account not found. Please sign up again.')
    }

    userStorageService.markEmailVerified(stored.id)
    const verified = userStorageService.findById(stored.id)!
    return createAuthResponse(verified)
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<void> {
    await delay()
    const stored = userStorageService.findByEmail(payload.email)
    if (!stored) throw new Error('No account found with this email')
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<void> {
    await delay()
    if (!payload.password) throw new Error('Password is required')
  },

  async resendVerification(email: string): Promise<void> {
    await delay(400)
    if (!email) throw new Error('Email is required')
  },

  logout(): void {
    sessionStorageService.clear()
  },

  getPersistedSession(): AuthResponse | null {
    const session = sessionStorageService.get()
    if (!session) return null
    return { user: session.user, token: session.token }
  },
}
