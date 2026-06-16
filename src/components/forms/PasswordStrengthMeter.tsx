import { getPasswordStrength, getStrengthSegments } from '@/utils/passwordStrength'
import { cn } from '@/utils/cn'

interface PasswordStrengthMeterProps {
  password: string
}

const strengthColors: Record<string, string> = {
  weak: 'text-red-500',
  fair: 'text-amber-500',
  good: 'text-blue-500',
  strong: 'text-success',
}

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  if (!password) return null

  const strength = getPasswordStrength(password)
  const segments = getStrengthSegments(strength)

  return (
    <div className="mt-2">
      <p className={cn('mb-2 text-sm font-medium capitalize', strengthColors[strength])}>
        {strength}
      </p>
      <div className="flex gap-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full',
              i <= segments ? 'bg-success' : 'bg-gray-200',
            )}
          />
        ))}
      </div>
    </div>
  )
}
