import { Link } from 'react-router-dom'
import { AuthCard } from '@/components/common/AuthCard'
import { Button } from '@/components/common/Button'
import { ROUTES } from '@/constants/routes'

export function NotFoundPage() {
  return (
    <div
      className="flex min-h-screen items-center justify-center px-4"
      style={{ background: 'linear-gradient(to bottom, #bae6fd, #ffffff)' }}
    >
      <AuthCard>
        <div className="text-center">
          <p className="text-6xl font-bold text-gray-200">404</p>
          <h1 className="mt-2 text-xl font-bold text-gray-900">Page not found</h1>
          <p className="mt-2 text-sm text-muted">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link to={ROUTES.LOGIN} className="mt-6 block">
            <Button fullWidth>Go to Login</Button>
          </Link>
        </div>
      </AuthCard>
    </div>
  )
}
