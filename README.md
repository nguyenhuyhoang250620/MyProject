# React + TypeScript + Vite - Feature-Based Architecture

Modern React application với feature-based architecture, Zustand state management, và React Query data fetching.

## 🚀 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool với SWC compiler
- **Zustand** - State management (lightweight, type-safe)
- **React Query** - Data fetching, caching, và synchronization
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint + Prettier** - Code quality và formatting

## 📁 Project Structure

```
src/
├── features/              # Feature-based modules
│   ├── home/
│   │   └── pages/
│   │       └── HomePage.tsx
│   └── todos/
│       ├── components/    # Feature-specific components
│       ├── hooks/         # Feature-specific hooks
│       ├── pages/         # Feature pages
│       ├── services/      # API services
│       ├── stores/        # Feature stores (Zustand)
│       └── types/         # Feature types
├── shared/                # Shared resources
│   ├── components/        # Reusable components
│   ├── lib/              # Utilities và configs (axios, etc.)
│   └── stores/           # Global stores
├── assets/               # Static assets
├── App.tsx              # App router
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 🎯 Key Features

### Feature-Based Organization
- Mỗi feature là một module độc lập
- Dễ scale và maintain
- Clear separation of concerns

### State Management với Zustand
- Simple và lightweight (< 1KB)
- No boilerplate code
- TypeScript support tốt
- DevTools integration

### Data Fetching với React Query
- Automatic caching và revalidation
- Background refetching
- Optimistic updates
- Loading và error states tự động

### Code Quality
- TypeScript strict mode
- ESLint với React hooks rules
- Prettier for consistent formatting
- Path aliases (@/, @features/, @shared/)

## 🛠️ Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🎨 Development Guidelines

### Creating a New Feature

1. Create feature folder in `src/features/`
2. Structure:
   ```
   features/
   └── your-feature/
       ├── components/     # Feature components
       ├── hooks/         # Custom hooks
       ├── pages/         # Feature pages
       ├── services/      # API services
       ├── stores/        # Zustand stores
       └── types/         # TypeScript types
   ```

### Using Zustand Store

```typescript
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

interface YourState {
  value: string
  setValue: (value: string) => void
}

export const useYourStore = create<YourState>()(
  devtools(
    persist(
      (set) => ({
        value: '',
        setValue: (value) => set({ value }),
      }),
      { name: 'your-storage' }
    )
  )
)
```

### Using React Query

```typescript
import { useQuery, useMutation } from '@tanstack/react-query'

// Query
export function useItems() {
  return useQuery({
    queryKey: ['items'],
    queryFn: () => apiClient.get('/items'),
  })
}

// Mutation
export function useCreateItem() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (data) => apiClient.post('/items', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })
}
```

### Adding New Routes

Edit `src/App.tsx`:

```typescript
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="your-route" element={<YourPage />} />
  </Route>
</Routes>
```

## 🔧 Configuration

### Path Aliases

Configured in `tsconfig.json` and `vite.config.ts`:
- `@/*` - src/
- `@features/*` - src/features/
- `@shared/*` - src/shared/
- `@assets/*` - src/assets/

### Environment Variables

Create `.env` file:
```env
VITE_API_BASE_URL=your_api_url
```

Access in code:
```typescript
import.meta.env.VITE_API_BASE_URL
```

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS](https://tailwindcss.com)

## 🤝 Best Practices

1. **Keep features isolated** - Each feature should be self-contained
2. **Use TypeScript strictly** - Define types for all data
3. **Leverage React Query** - For all server state management
4. **Keep Zustand minimal** - Only for client state
5. **Write reusable components** - Place in shared/components
6. **Use path aliases** - For cleaner imports
7. **Follow naming conventions** - PascalCase for components, camelCase for functions

---

Built with ❤️ using modern React ecosystem
