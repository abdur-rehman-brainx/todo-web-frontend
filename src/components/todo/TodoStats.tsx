import { AlertCircle, CheckCircle2, ClipboardList, Clock } from 'lucide-react'
import type { TodoStats as TodoStatsType } from '@/types/todo.types'

interface TodoStatsProps {
  stats: TodoStatsType
}

const statCards = [
  { key: 'total' as const, label: 'Total Tasks', icon: ClipboardList, color: 'bg-blue-50 text-blue-600' },
  { key: 'active' as const, label: 'Active', icon: Clock, color: 'bg-amber-50 text-amber-600' },
  { key: 'completed' as const, label: 'Completed', icon: CheckCircle2, color: 'bg-green-50 text-green-600' },
  { key: 'overdue' as const, label: 'Overdue', icon: AlertCircle, color: 'bg-red-50 text-red-600' },
]

export function TodoStats({ stats }: TodoStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statCards.map(({ key, label, icon: Icon, color }) => (
        <div
          key={key}
          className="rounded-2xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className={`mb-3 inline-flex rounded-xl p-2.5 ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats[key]}</p>
          <p className="mt-0.5 text-sm text-muted">{label}</p>
        </div>
      ))}
    </div>
  )
}
