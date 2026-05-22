import { AuthBootstrap } from '@/components/auth/AuthBootstrap'
import { AppRoutes } from '@/routes/AppRoutes'

export function App() {
  return (
    <>
      <AuthBootstrap />
      <AppRoutes />
    </>
  )
}
