import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'w-full max-w-[420px] rounded-3xl bg-white/95 p-8 shadow-[var(--shadow-card)] backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </div>
  )
}
