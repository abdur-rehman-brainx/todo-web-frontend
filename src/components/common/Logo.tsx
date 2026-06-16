import { cn } from '@/utils/cn'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md'
}

export function Logo({ className, size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8'
  const textSize = size === 'sm' ? 'text-base' : 'text-lg'

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div
        className={cn(
          'flex items-center justify-center rounded-lg bg-primary text-white',
          iconSize,
        )}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden>
          <path
            d="M7 6h10v3H7V6zm0 5h7v3H7v-3zm0 5h10v3H7v-3z"
            fill="currentColor"
          />
        </svg>
      </div>
      <span className={cn('font-bold text-primary', textSize)}>Todo-X</span>
    </div>
  )
}
