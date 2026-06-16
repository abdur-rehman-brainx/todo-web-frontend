import { Navigate, Outlet } from 'react-router-dom'
import { Spinner } from '@/components/common/Spinner'
import { ROUTES } from '@/constants/routes'
import { useAppSelector } from '@/store/hooks'
import {
  selectIsAuthReady,
  selectIsAuthorized,
  selectNeedsEmailVerification,
} from '@/store/authSelectors'

export function VerificationRoute() {
  const isReady = useAppSelector(selectIsAuthReady)
  const isAuthorized = useAppSelector(selectIsAuthorized)
  const needsVerification = useAppSelector(selectNeedsEmailVerification)

  if (!isReady) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" className="border-gray-300 border-t-accent" />
      </div>
    )
  }

  if (isAuthorized) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  if (!needsVerification) {
    return <Navigate to={ROUTES.LOGIN} replace />
  }

  return <Outlet />
}
