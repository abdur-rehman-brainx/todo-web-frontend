import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ROUTES } from '@/constants/routes'
import { clearAuthError, login, logout, signup, verifyEmail } from '@/store/authSlice'
import { resetTodos } from '@/store/todoSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import type { LoginCredentials, SignupCredentials } from '@/types/auth.types'

export function useAuth() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const {
    user,
    isAuthenticated,
    isLoading,
    isInitializing,
    error,
    pendingEmail,
    pendingVerification,
  } = useAppSelector((state) => state.auth)

  const handleLogin = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await dispatch(login(credentials))
      if (login.fulfilled.match(result)) {
        if (result.payload.requiresVerification) {
          toast.success('Please verify your email to continue')
          navigate(ROUTES.VERIFY_EMAIL, { replace: true })
          return
        }
        toast.success(`Welcome back, ${result.payload.user.name}!`)
        const redirectTo =
          (location.state as { from?: string } | null)?.from ?? ROUTES.DASHBOARD
        navigate(redirectTo, { replace: true })
      } else {
        toast.error((result.payload as string) || 'Login failed')
      }
    },
    [dispatch, navigate, location.state],
  )

  const handleSignup = useCallback(
    async (credentials: SignupCredentials) => {
      const result = await dispatch(signup(credentials))
      if (signup.fulfilled.match(result)) {
        toast.success('Verification code sent to your email!')
        navigate(ROUTES.VERIFY_EMAIL, { replace: true })
      } else {
        toast.error((result.payload as string) || 'Signup failed')
      }
    },
    [dispatch, navigate],
  )

  const handleVerifyEmail = useCallback(
    async (code: string) => {
      const userId = pendingVerification?.user.id
      if (!userId) {
        toast.error('Session expired. Please sign up again.')
        navigate(ROUTES.SIGNUP, { replace: true })
        return false
      }

      const result = await dispatch(verifyEmail({ userId, code }))
      if (verifyEmail.fulfilled.match(result)) {
        toast.success('Email verified successfully!')
        navigate(ROUTES.DASHBOARD, { replace: true })
        return true
      }
      toast.error((result.payload as string) || 'Verification failed')
      return false
    },
    [dispatch, navigate, pendingVerification?.user.id],
  )

  const handleLogout = useCallback(() => {
    dispatch(resetTodos())
    dispatch(logout())
    toast.success('Logged out successfully')
    navigate(ROUTES.LOGIN, { replace: true })
  }, [dispatch, navigate])

  const clearError = useCallback(() => {
    dispatch(clearAuthError())
  }, [dispatch])

  return {
    user,
    isAuthenticated,
    isLoading,
    isInitializing,
    error,
    pendingEmail,
    pendingVerification,
    handleLogin,
    handleSignup,
    handleVerifyEmail,
    handleLogout,
    clearError,
  }
}
