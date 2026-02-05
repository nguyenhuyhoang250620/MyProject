import apiClient from '@/shared/lib/axios'
import { Todo, CreateTodoDto } from '../types/todo'

export const todoService = {
  getTodos: async (): Promise<Todo[]> => {
    const response = await apiClient.get<Todo[]>('/todos?_limit=10')
    return response.data
  },

  getTodoById: async (id: number): Promise<Todo> => {
    const response = await apiClient.get<Todo>(`/todos/${id}`)
    return response.data
  },

  createTodo: async (data: CreateTodoDto): Promise<Todo> => {
    const response = await apiClient.post<Todo>('/todos', data)
    return response.data
  },

  updateTodo: async (id: number, data: Partial<Todo>): Promise<Todo> => {
    const response = await apiClient.patch<Todo>(`/todos/${id}`, data)
    return response.data
  },

  deleteTodo: async (id: number): Promise<void> => {
    await apiClient.delete(`/todos/${id}`)
  },
}
