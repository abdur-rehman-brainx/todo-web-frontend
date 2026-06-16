import { forwardRef, useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import { Input } from '@/components/common/Input'

interface PasswordInputProps {
  name?: string
  placeholder?: string
  error?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ name, placeholder = 'Password', error, value, onChange, onBlur }, ref) => {
    const [visible, setVisible] = useState(false)

    return (
      <Input
        ref={ref}
        name={name}
        type={visible ? 'text' : 'password'}
        placeholder={placeholder}
        error={error}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        leftIcon={<Lock className="h-4 w-4" />}
        rightIcon={
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="text-gray-400 hover:text-gray-600"
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
      />
    )
  },
)

PasswordInput.displayName = 'PasswordInput'
