import { Routes, Route } from 'react-router-dom'
import Layout from '@/shared/components/Layout'
import HomePage from '@/features/home/pages/HomePage'
import TodoPage from '@/features/todos/pages/TodoPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="todos" element={<TodoPage />} />
      </Route>
    </Routes>
  )
}

export default App
