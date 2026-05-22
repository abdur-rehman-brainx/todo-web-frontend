import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import { todoSchema, type TodoFormData } from '@/schemas/todoSchemas'
import type { Todo } from '@/types/todo.types'
import { PRIORITIES } from '@/constants/priorities'

interface TodoFormProps {
  todo?: Todo | null
  onSubmit: (data: TodoFormData) => Promise<boolean>
  onCancel: () => void
}

export function TodoForm({ todo, onSubmit, onCancel }: TodoFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
    },
  })

  useEffect(() => {
    if (todo) {
      reset({
        title: todo.title,
        description: todo.description || '',
        priority: todo.priority,
        dueDate: todo.dueDate ? todo.dueDate.split('T')[0] : '',
      })
    } else {
      reset({ title: '', description: '', priority: 'medium', dueDate: '' })
    }
  }, [todo, reset])

  const handleFormSubmit = async (data: TodoFormData) => {
    const success = await onSubmit(data)
    if (success && !todo) reset()
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <Input
        {...register('title')}
        label="Title"
        placeholder="What needs to be done?"
        error={errors.title?.message}
      />
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">Description</label>
        <textarea
          {...register('description')}
          placeholder="Add details (optional)"
          rows={3}
          className="w-full rounded-xl border border-border bg-gray-50 px-4 py-3 text-sm focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
        {errors.description && (
          <p className="mt-1.5 text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">Priority</label>
        <select
          {...register('priority')}
          className="w-full rounded-xl border border-border bg-gray-50 px-4 py-3 text-sm focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20"
        >
          {PRIORITIES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <Input
        {...register('dueDate')}
        type="date"
        label="Due Date"
        error={errors.dueDate?.message}
      />
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting} className="flex-1">
          {todo ? 'Save Changes' : 'Add Todo'}
        </Button>
      </div>
    </form>
  )
}
