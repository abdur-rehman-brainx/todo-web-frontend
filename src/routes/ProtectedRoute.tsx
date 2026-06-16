import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Spinner } from '@/components/common/Spinner'
import { ROUTES } from '@/constants/routes'
import { useAppSelector } from '@/store/hooks'
import { selectIsAuthReady, selectIsAuthorized } from '@/store/authSelectors'

export function ProtectedRoute() {
  const location = useLocation()
  const isReady = useAppSelector(selectIsAuthReady)
  const isAuthorized = useAppSelector(selectIsAuthorized)

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" className="border-gray-300 border-t-accent" />
      </div>
    )
  }

  if (!isAuthorized) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
