import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { todoService } from '../services/todoService'
import { CreateTodoDto } from '../types/todo'

export const TODO_KEYS = {
  all: ['todos'] as const,
  lists: () => [...TODO_KEYS.all, 'list'] as const,
  list: (filters: string) => [...TODO_KEYS.lists(), { filters }] as const,
  details: () => [...TODO_KEYS.all, 'detail'] as const,
  detail: (id: number) => [...TODO_KEYS.details(), id] as const,
}

export function useTodos() {
  return useQuery({
    queryKey: TODO_KEYS.lists(),
    queryFn: todoService.getTodos,
  })
}

export function useTodo(id: number) {
  return useQuery({
    queryKey: TODO_KEYS.detail(id),
    queryFn: () => todoService.getTodoById(id),
    enabled: !!id,
  })
}

export function useCreateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateTodoDto) => todoService.createTodo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.lists() })
    },
  })
}

export function useUpdateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateTodoDto & { completed?: boolean }> }) =>
      todoService.updateTodo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.lists() })
    },
  })
}

export function useDeleteTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => todoService.deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODO_KEYS.lists() })
    },
  })
}
