import { useAuthStore } from '@/shared/stores/authStore'

export default function HomePage() {
  const { user, isAuthenticated } = useAuthStore()

  return (
    <div className="px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to React + TypeScript + Vite
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Feature-based architecture với Zustand & React Query
        </p>

        {isAuthenticated && (
          <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg inline-block">
            <p className="text-green-800">
              Chào mừng, <strong>{user?.name}</strong>!
            </p>
            <p className="text-sm text-green-600 mt-2">Email: {user?.email}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">⚡ Vite + SWC</h3>
            <p className="text-gray-600 text-sm">Lightning fast HMR và build siêu nhanh</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">🐻 Zustand</h3>
            <p className="text-gray-600 text-sm">State management đơn giản và mạnh mẽ</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">🔄 React Query</h3>
            <p className="text-gray-600 text-sm">Data fetching và caching tự động</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">🎨 Tailwind CSS</h3>
            <p className="text-gray-600 text-sm">Utility-first CSS framework</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">📁 Feature-based</h3>
            <p className="text-gray-600 text-sm">Tổ chức code theo tính năng</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">🛠️ TypeScript</h3>
            <p className="text-gray-600 text-sm">Type-safe code với TS strict mode</p>
          </div>
        </div>
      </div>
    </div>
  )
}
