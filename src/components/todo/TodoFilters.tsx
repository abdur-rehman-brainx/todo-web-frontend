import { STATUS_FILTERS } from '@/constants/filters'
import { PRIORITIES } from '@/constants/priorities'
import type { PriorityFilter, StatusFilter } from '@/types/todo.types'
import { cn } from '@/utils/cn'

interface TodoFiltersProps {
  statusFilter: StatusFilter
  priorityFilter: PriorityFilter
  onStatusChange: (status: StatusFilter) => void
  onPriorityChange: (priority: PriorityFilter) => void
}

export function TodoFilters({
  statusFilter,
  priorityFilter,
  onStatusChange,
  onPriorityChange,
}: TodoFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-1 rounded-xl bg-gray-100 p-1">
        {STATUS_FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onStatusChange(value)}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-all',
              statusFilter === value
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-muted hover:text-gray-700',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <select
        value={priorityFilter}
        onChange={(e) => onPriorityChange(e.target.value as PriorityFilter)}
        className="rounded-xl border border-border bg-white px-4 py-2 text-sm text-gray-700 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
      >
        <option value="all">All Priorities</option>
        {PRIORITIES.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  )
}
