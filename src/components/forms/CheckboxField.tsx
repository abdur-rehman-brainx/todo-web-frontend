interface CheckboxFieldProps {
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string
  children: React.ReactNode
}

export function CheckboxField({ checked, onChange, error, children }: CheckboxFieldProps) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-2.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent/30"
        />
        <span className="text-sm text-gray-600">{children}</span>
      </label>
      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  )
}
