import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Mail, User } from 'lucide-react'
import { AuthCard } from '@/components/common/AuthCard'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { AuthDivider } from '@/components/forms/AuthDivider'
import { CheckboxField } from '@/components/forms/CheckboxField'
import { PasswordInput } from '@/components/forms/PasswordInput'
import { SocialLoginButtons } from '@/components/forms/SocialLoginButtons'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { signupSchema, type SignupFormData } from '@/schemas/authSchemas'

export function SignupPage() {
  const { handleSignup, isLoading } = useAuth()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { terms: false },
  })

  return (
    <AuthCard>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
        <p className="mt-2 text-sm text-muted">Let&apos;s get you started with Todo-X.</p>
      </div>

      <form
        onSubmit={handleSubmit((data) =>
          handleSignup({ name: data.name, email: data.email, password: data.password }),
        )}
        className="space-y-4"
      >
        <Input
          {...register('name')}
          placeholder="Full Name"
          error={errors.name?.message}
          leftIcon={<User className="h-4 w-4" />}
        />
        <Input
          {...register('email')}
          type="email"
          placeholder="Email"
          error={errors.email?.message}
          leftIcon={<Mail className="h-4 w-4" />}
        />
        <PasswordInput {...register('password')} error={errors.password?.message} />
        <PasswordInput
          {...register('confirmPassword')}
          placeholder="Confirm Password"
          error={errors.confirmPassword?.message}
        />
        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <CheckboxField
              checked={field.value}
              onChange={field.onChange}
              error={errors.terms?.message}
            >
              I agree to the{' '}
              <span className="text-accent">Terms of Service</span> and{' '}
              <span className="text-accent">Privacy Policy</span>
            </CheckboxField>
          )}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>
          Sign Up
        </Button>
      </form>

      <AuthDivider />
      <SocialLoginButtons />

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="font-semibold text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  )
}
