export interface User {
  id: string
  name: string
  email: string
}

export interface AuthResponse {
  user: User
  token: string
  requiresVerification?: boolean
}

export interface VerifyEmailPayload {
  userId: string
  code: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  name: string
  email: string
  password: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ResetPasswordPayload {
  password: string
  token?: string
}
