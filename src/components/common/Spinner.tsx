import { cn } from '@/utils/cn'
import { SPINNER_SIZES, type SpinnerSize } from '@/constants/ui'

interface SpinnerProps {
  size?: SpinnerSize
  className?: string
}

export function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <span
      className={cn(
        'inline-block animate-spin rounded-full border-white/30 border-t-white',
        SPINNER_SIZES[size],
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  )
}
