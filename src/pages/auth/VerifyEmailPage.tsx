import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import { AuthCard } from '@/components/common/AuthCard'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { resendVerification } from '@/store/authSlice'
import { useAppDispatch } from '@/store/hooks'
import { verifyEmailSchema, type VerifyEmailFormData } from '@/schemas/authSchemas'

export function VerifyEmailPage() {
  const dispatch = useAppDispatch()
  const { handleVerifyEmail, isLoading, pendingEmail, pendingVerification } = useAuth()
  const email = pendingVerification?.user.email || pendingEmail || 'your email'
  const [resent, setResent] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyEmailFormData>({
    resolver: zodResolver(verifyEmailSchema),
  })

  const onSubmit = async (data: VerifyEmailFormData) => {
    await handleVerifyEmail(data.code)
  }

  const handleResend = async () => {
    const result = await dispatch(resendVerification(email))
    if (resendVerification.fulfilled.match(result)) {
      toast.success('New verification code sent!')
      setResent(true)
    } else {
      toast.error('Failed to resend code')
    }
  }

  const icon = (
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-md">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
        <Mail className="h-7 w-7 text-accent" />
      </div>
    </div>
  )

  return (
    <AuthCard icon={icon}>
      <div className="text-center">
        <h1 className="text-xl font-bold text-gray-900">Verify your email</h1>
        <p className="mt-2 text-sm text-muted">
          We&apos;ve sent a verification code to
        </p>
        <p className="mt-1 text-sm font-semibold text-accent">{email}</p>
        <p className="mt-3 text-sm text-muted">
          Enter any code below to continue (demo mode).
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <Input
          {...register('code')}
          label="Verification code"
          placeholder="Enter code (e.g. 123456)"
          error={errors.code?.message}
          autoComplete="one-time-code"
          maxLength={10}
        />
        <Button type="submit" fullWidth isLoading={isLoading}>
          Verify &amp; Continue
        </Button>
      </form>

      <Button
        variant="secondary"
        fullWidth
        className="mt-3"
        onClick={handleResend}
        isLoading={isLoading}
        disabled={resent}
      >
        {resent ? 'Code Sent' : 'Resend Code'}
      </Button>

      <p className="mt-6 text-center">
        <Link to={ROUTES.LOGIN} className="text-sm font-medium text-accent hover:underline">
          Back to login
        </Link>
      </p>
    </AuthCard>
  )
}
