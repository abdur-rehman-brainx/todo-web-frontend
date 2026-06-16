import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AuthCard } from '@/components/common/AuthCard'
import { Button } from '@/components/common/Button'
import { PasswordInput } from '@/components/forms/PasswordInput'
import { PasswordStrengthMeter } from '@/components/forms/PasswordStrengthMeter'
import { ROUTES } from '@/constants/routes'
import { resetPassword } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { resetPasswordSchema, type ResetPasswordFormData } from '@/schemas/authSchemas'

export function ResetPasswordPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { isLoading } = useAppSelector((state) => state.auth)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  })

  const password = useWatch({ control, name: 'password' })

  const onSubmit = async (data: ResetPasswordFormData) => {
    const result = await dispatch(resetPassword({ password: data.password }))
    if (resetPassword.fulfilled.match(result)) {
      toast.success('Password reset successfully!')
      navigate(ROUTES.RESET_SUCCESS)
    } else {
      toast.error((result.payload as string) || 'Failed to reset password')
    }
  }

  return (
    <AuthCard>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Reset your password</h1>
        <p className="mt-2 text-sm text-muted">Enter your new password below.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <PasswordInput
            {...register('password')}
            placeholder="New Password"
            error={errors.password?.message}
          />
          <PasswordStrengthMeter password={password || ''} />
        </div>
        <PasswordInput
          {...register('confirmPassword')}
          placeholder="Confirm Password"
          error={errors.confirmPassword?.message}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>
          Reset Password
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
