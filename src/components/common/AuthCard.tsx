import type { ReactNode } from 'react'
import { Card } from './Card'
import { Logo } from './Logo'

interface AuthCardProps {
  children: ReactNode
  icon?: ReactNode
}

export function AuthCard({ children, icon }: AuthCardProps) {
  return (
    <Card>
      <Logo className="mb-8" />
      {icon && <div className="mb-6 flex justify-center">{icon}</div>}
      {children}
    </Card>
  )
}
