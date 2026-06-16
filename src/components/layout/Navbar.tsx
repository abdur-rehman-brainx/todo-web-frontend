import { Menu, Plus } from 'lucide-react'
import { ProfileDropdown } from './ProfileDropdown'

interface NavbarProps {
  onMenuClick: () => void
  onAddTodo: () => void
}

export function Navbar({ onMenuClick, onAddTodo }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-white px-4 lg:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex-1">
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
      </div>

      <button
        onClick={onAddTodo}
        className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        <Plus className="h-4 w-4" />
        <span className="hidden sm:inline">New Todo</span>
      </button>

      <ProfileDropdown />
    </header>
  )
}
