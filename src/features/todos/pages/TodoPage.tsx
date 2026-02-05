import { useState } from 'react'
import { useTodos, useCreateTodo, useUpdateTodo, useDeleteTodo } from '../hooks/useTodos'
import { useTodoFilterStore } from '../stores/todoFilterStore'
import TodoItem from '../components/TodoItem'
import Loading from '@/shared/components/Loading'

export default function TodoPage() {
  const [newTodoTitle, setNewTodoTitle] = useState('')
  const { filter, setFilter } = useTodoFilterStore()
  const { data: todos, isLoading, error } = useTodos()
  const createTodo = useCreateTodo()
  const updateTodo = useUpdateTodo()
  const deleteTodo = useDeleteTodo()

  const handleCreateTodo = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTodoTitle.trim()) return

    createTodo.mutate(
      {
        title: newTodoTitle,
        userId: 1,
      },
      {
        onSuccess: () => {
          setNewTodoTitle('')
        },
      }
    )
  }

  const handleToggleTodo = (id: number, completed: boolean) => {
    updateTodo.mutate({ id, data: { completed } })
  }

  const handleDeleteTodo = (id: number) => {
    deleteTodo.mutate(id)
  }

  const filteredTodos = todos?.filter(todo => {
    if (filter === 'completed') return todo.completed
    if (filter === 'active') return !todo.completed
    return true
  })

  if (isLoading) return <Loading size="lg" />
  if (error) return <div className="text-red-600">Error: {error.message}</div>

  return (
    <div className="max-w-3xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Todo List</h1>

      <form onSubmit={handleCreateTodo} className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodoTitle}
            onChange={e => setNewTodoTitle(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={createTodo.isPending}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createTodo.isPending ? 'Adding...' : 'Add'}
          </button>
        </div>
      </form>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All ({todos?.length || 0})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-4 py-2 rounded-lg ${
            filter === 'active'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Active ({todos?.filter(t => !t.completed).length || 0})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-lg ${
            filter === 'completed'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Completed ({todos?.filter(t => t.completed).length || 0})
        </button>
      </div>

      <div className="space-y-2">
        {filteredTodos?.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No todos found</p>
        ) : (
          filteredTodos?.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          ))
        )}
      </div>
    </div>
  )
}
