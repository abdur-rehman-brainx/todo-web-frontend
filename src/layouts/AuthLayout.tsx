import { Outlet } from 'react-router-dom'
import backgroundImage from '@/assets/background.png'

export function AuthLayout() {
  return (
    <div
      className="relative flex min-h-screen items-center justify-center px-4 py-10"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(186,230,253,0.4), rgba(255,255,255,0.9)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Outlet />
    </div>
  )
}
