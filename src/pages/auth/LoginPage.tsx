import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { AuthCard } from '@/components/common/AuthCard'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { AuthDivider } from '@/components/forms/AuthDivider'
import { PasswordInput } from '@/components/forms/PasswordInput'
import { SocialLoginButtons } from '@/components/forms/SocialLoginButtons'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { loginSchema, type LoginFormData } from '@/schemas/authSchemas'

export function LoginPage() {
  const { handleLogin, isLoading } = useAuth()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginFormData) => {
    handleLogin(data)
  }

  return (
    <AuthCard>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Sign in to your account</h1>
        <p className="mt-2 text-sm text-muted">Welcome back! Please enter your details.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          {...register('email')}
          type="email"
          placeholder="Email"
          error={errors.email?.message}
          leftIcon={<Mail className="h-4 w-4" />}
        />
        <PasswordInput
          {...register('password')}
          error={errors.password?.message}
        />
        <div className="flex justify-end">
          <Link to={ROUTES.FORGOT_PASSWORD} className="text-sm font-medium text-accent hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" fullWidth isLoading={isLoading}>
          Sign In
        </Button>
      </form>

      <AuthDivider />
      <SocialLoginButtons />

      <p className="mt-6 text-center text-sm text-muted">
        Don&apos;t have an account?{' '}
        <Link to={ROUTES.SIGNUP} className="font-semibold text-accent hover:underline">
          Sign up
        </Link>
      </p>
    </AuthCard>
  )
}
