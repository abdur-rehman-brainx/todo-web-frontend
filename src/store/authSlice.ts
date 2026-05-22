import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { isValidAuthToken } from '@/lib/auth/token'
import { authService } from '@/services/authService'
import { sessionStorageService } from '@/services/sessionStorageService'
import type {
  ForgotPasswordPayload,
  LoginCredentials,
  ResetPasswordPayload,
  SignupCredentials,
  User,
  VerifyEmailPayload,
} from '@/types/auth.types'

interface PendingVerification {
  user: User
  token: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  isInitializing: boolean
  error: string | null
  pendingEmail: string | null
  pendingVerification: PendingVerification | null
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  isInitializing: true,
  error: null,
  pendingEmail: null,
  pendingVerification: null,
}

export const login = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      return await authService.login(credentials)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const signup = createAsyncThunk(
  'auth/signup',
  async (credentials: SignupCredentials, { rejectWithValue }) => {
    try {
      return await authService.signup(credentials)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const verifyEmail = createAsyncThunk(
  'auth/verifyEmail',
  async (payload: VerifyEmailPayload, { rejectWithValue }) => {
    try {
      return await authService.verifyEmail(payload)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const initializeAuth = createAsyncThunk('auth/initialize', async (_, { getState }) => {
  const state = getState() as { auth: AuthState }
  const { token, user, isAuthenticated, pendingVerification } = state.auth

  if (pendingVerification && !isAuthenticated) {
    return null
  }

  if (!isAuthenticated || !token || !user) {
    authService.logout()
    return null
  }

  if (!isValidAuthToken(token) || !sessionStorageService.isValid(token, user.id)) {
    authService.logout()
    return null
  }

  const session = authService.getPersistedSession()
  if (!session || session.user.id !== user.id) {
    authService.logout()
    return null
  }

  return session
})

export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (payload: ForgotPasswordPayload, { rejectWithValue }) => {
    try {
      await authService.forgotPassword(payload)
      return payload.email
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async (payload: ResetPasswordPayload, { rejectWithValue }) => {
    try {
      await authService.resetPassword(payload)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

export const resendVerification = createAsyncThunk(
  'auth/resendVerification',
  async (email: string, { rejectWithValue }) => {
    try {
      await authService.resendVerification(email)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  },
)

function applyPendingVerification(
  state: AuthState,
  payload: { user: User; token: string },
): void {
  state.pendingVerification = { user: payload.user, token: payload.token }
  state.pendingEmail = payload.user.email
  state.user = null
  state.token = null
  state.isAuthenticated = false
}

function applyAuthenticatedSession(
  state: AuthState,
  payload: { user: User; token: string },
): void {
  state.user = payload.user
  state.token = payload.token
  state.isAuthenticated = true
  state.pendingVerification = null
  state.pendingEmail = null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      authService.logout()
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.error = null
      state.pendingEmail = null
      state.pendingVerification = null
    },
    clearAuthError: (state) => {
      state.error = null
    },
    setPendingEmail: (state, action) => {
      state.pendingEmail = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeAuth.pending, (state) => {
        state.isInitializing = true
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.isInitializing = false
        if (action.payload) {
          applyAuthenticatedSession(state, action.payload)
        } else if (!state.pendingVerification) {
          state.user = null
          state.token = null
          state.isAuthenticated = false
        }
      })
      .addCase(initializeAuth.rejected, (state) => {
        state.isInitializing = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.pendingVerification = null
      })
      .addCase(login.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false
        if (action.payload.requiresVerification) {
          applyPendingVerification(state, action.payload)
        } else {
          applyAuthenticatedSession(state, action.payload)
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(signup.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.isLoading = false
        applyPendingVerification(state, action.payload)
      })
      .addCase(signup.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(verifyEmail.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.isLoading = false
        applyAuthenticatedSession(state, action.payload)
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.isLoading = false
        state.pendingEmail = action.payload
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(resendVerification.pending, (state) => {
        state.isLoading = true
      })
      .addCase(resendVerification.fulfilled, (state) => {
        state.isLoading = false
      })
      .addCase(resendVerification.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  },
})

export const { logout, clearAuthError, setPendingEmail } = authSlice.actions
export default authSlice.reducer
