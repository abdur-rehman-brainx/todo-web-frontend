import { type ButtonHTMLAttributes } from 'react'
import { Spinner } from './Spinner'
import { cn } from '@/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  isLoading?: boolean
  fullWidth?: boolean
}

const variants = {
  primary:
    'bg-primary text-white hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent/30',
  secondary:
    'bg-white text-gray-700 border border-border hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-accent/20',
  ghost: 'bg-transparent text-accent hover:text-accent/80',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

export function Button({
  children,
  variant = 'primary',
  isLoading = false,
  fullWidth = false,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  )
}
