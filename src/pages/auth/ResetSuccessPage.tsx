import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { AuthCard } from '@/components/common/AuthCard'
import { ROUTES } from '@/constants/routes'

export function ResetSuccessPage() {
  const icon = (
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-md">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
        <Check className="h-7 w-7 text-success" strokeWidth={3} />
      </div>
    </div>
  )

  return (
    <AuthCard icon={icon}>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Password reset successful!</h1>
        <p className="mt-2 text-sm text-muted">Your password has been reset successfully.</p>
      </div>
      <Link
        to={ROUTES.LOGIN}
        className="mt-6 flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Continue to Login
      </Link>
    </AuthCard>
  )
}
