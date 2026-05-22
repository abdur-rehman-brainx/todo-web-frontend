export function AuthDivider({ text = 'Or continue with' }: { text?: string }) {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border" />
      </div>
      <div className="relative flex justify-center text-xs">
        <span className="bg-white px-3 text-muted">{text}</span>
      </div>
    </div>
  )
}
