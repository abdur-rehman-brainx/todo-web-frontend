import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import { AuthCard } from '@/components/common/AuthCard'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { ROUTES } from '@/constants/routes'
import { forgotPassword } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/schemas/authSchemas'

export function ForgotPasswordPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { isLoading } = useAppSelector((state) => state.auth)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const result = await dispatch(forgotPassword(data))
    if (forgotPassword.fulfilled.match(result)) {
      toast.success('Reset link sent to your email!')
      navigate(ROUTES.RESET_PASSWORD)
    } else {
      toast.error((result.payload as string) || 'Failed to send reset link')
    }
  }

  const icon = (
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-md">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
        <Lock className="h-7 w-7 text-accent" />
      </div>
    </div>
  )

  return (
    <AuthCard icon={icon}>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Forgot password?</h1>
        <p className="mt-2 text-sm text-muted">
          Enter your email and we&apos;ll send you a link to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          {...register('email')}
          type="email"
          placeholder="Email"
          error={errors.email?.message}
          leftIcon={<Mail className="h-4 w-4" />}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>
          Send Reset Link
        </Button>
      </form>

      <p className="mt-6 text-center">
        <Link to={ROUTES.LOGIN} className="text-sm font-medium text-accent hover:underline">
          Back to login
        </Link>
      </p>
    </AuthCard>
  )
}
