import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface TodoFilterState {
  filter: 'all' | 'completed' | 'active'
  setFilter: (filter: 'all' | 'completed' | 'active') => void
}

export const useTodoFilterStore = create<TodoFilterState>()(
  devtools(set => ({
    filter: 'all',
    setFilter: filter => set({ filter }),
  }))
)
