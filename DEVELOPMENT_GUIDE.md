# Development Guide

## Quick Start

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and set VITE_API_URL

# Start dev server
pnpm dev
```

## Project Architecture

### Folder Structure

```
src/
├── components/              # Reusable components
│   ├── ui/                 # Base UI components (Button, Input, Skeleton)
│   ├── Layout/             # Layout components (Header, Footer, Layout wrapper)
│   └── Common/             # Feature-specific components (TODO)
│
├── pages/                  # Page components (route-mapped)
│   ├── Landing.tsx
│   ├── ProductList.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── Orders.tsx
│   ├── Profile.tsx
│   └── auth/
│       ├── Login.tsx
│       └── Register.tsx
│
├── services/               # API service layer
│   ├── auth.service.ts
│   ├── product.service.ts
│   ├── cart.service.ts
│   ├── order.service.ts
│   ├── category.service.ts
│   └── address.service.ts
│
├── hooks/                  # Custom React hooks
│   ├── useProducts.ts
│   ├── useCart.ts
│   └── useOrders.ts
│
├── contexts/               # React Context providers
│   └── AuthContext.tsx
│
├── types/                  # TypeScript type definitions
│   └── api.types.ts
│
├── lib/                    # Utilities and helpers
│   ├── api-client.ts      # Axios instance
│   ├── query-client.ts    # React Query config
│   └── utils.ts           # Helper functions
│
├── styles/                 # Global styles
│   └── globals.css
│
└── App.tsx                # Root component with routing
```

## Adding a New Feature

### 1. Add API Types

Update `src/types/api.types.ts` with new interfaces/types.

### 2. Create Service Layer

Create `src/services/feature.service.ts`:

```typescript
import { apiClient } from '../lib/api-client'
import { YourType } from '../types/api.types'

export const featureService = {
  getAll: async (): Promise<YourType[]> => {
    const response = await apiClient.get<YourType[]>('/endpoint')
    return response.data
  },
  
  getById: async (id: string): Promise<YourType> => {
    const response = await apiClient.get<YourType>(`/endpoint/${id}`)
    return response.data
  },
  
  create: async (data: any): Promise<YourType> => {
    const response = await apiClient.post<YourType>('/endpoint', data)
    return response.data
  },
}
```

### 3. Create Custom Hooks

Create `src/hooks/useFeature.ts`:

```typescript
import { useQuery, useMutation } from '@tanstack/react-query'
import { featureService } from '../services/feature.service'
import { queryClient } from '../lib/query-client'

export const useFeature = () => {
  return useQuery({
    queryKey: ['feature'],
    queryFn: () => featureService.getAll(),
  })
}

export const useFeatureById = (id: string) => {
  return useQuery({
    queryKey: ['feature', id],
    queryFn: () => featureService.getById(id),
    enabled: !!id,
  })
}

export const useCreateFeature = () => {
  return useMutation({
    mutationFn: (data) => featureService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feature'] })
    },
  })
}
```

### 4. Create Components

Create feature-specific components in `src/components/Feature/` or implement in pages.

### 5. Add Routes

Update `src/App.tsx` with new routes:

```typescript
<Route
  path="/feature"
  element={
    <ProtectedRoute>
      <Layout>
        <YourPage />
      </Layout>
    </ProtectedRoute>
  }
/>
```

## Styling Guide

### Using Tailwind

All styling should use Tailwind utility classes:

```tsx
// ✅ Good
<div className="flex items-center gap-4 px-6 py-4 bg-primary text-primary-foreground rounded-lg">
  Content
</div>

// ❌ Avoid
<div style={{display: 'flex', gap: '1rem'}}>
  Content
</div>
```

### Design Tokens

Use CSS variables defined in `src/styles/globals.css`:

```tsx
// Colors
className="bg-background text-foreground"
className="bg-card border border-border"
className="bg-primary text-primary-foreground"
className="bg-muted text-muted-foreground"
className="bg-destructive text-destructive-foreground"

// Responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
```

### Creating a Custom Component

```tsx
import React from 'react'
import { cn } from '../lib/utils'

interface MyComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
}

const MyComponent = React.forwardRef<HTMLDivElement, MyComponentProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variantStyles = {
      primary: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-foreground',
    }
    
    const sizeStyles = {
      sm: 'px-2 py-1 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    }
    
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg transition-all',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      />
    )
  },
)

MyComponent.displayName = 'MyComponent'

export default MyComponent
```

## Form Handling

### Using React Hook Form + Zod

```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password too short'),
})

type FormData = z.infer<typeof schema>

export function MyForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })
  
  const onSubmit = async (data: FormData) => {
    // Handle submission
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        {...register('email')}
        error={errors.email?.message}
        label="Email"
      />
      <Input
        {...register('password')}
        error={errors.password?.message}
        label="Password"
        type="password"
      />
      <Button type="submit" isLoading={isSubmitting}>
        Submit
      </Button>
    </form>
  )
}
```

## API Integration

### Making API Calls

Always use the service layer:

```tsx
import { useProducts } from '../hooks/useProducts'

export function ProductList() {
  const { data, isLoading, error } = useProducts()
  
  if (isLoading) return <ProductListSkeleton />
  if (error) return <ErrorMessage error={error} />
  if (!data) return null
  
  return (
    <div>
      {data.data.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
```

### Error Handling

```tsx
import { useProducts } from '../hooks/useProducts'

export function ProductList() {
  const { data, isLoading, error } = useProducts()
  
  if (error) {
    return (
      <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
        <p className="text-destructive">
          {error instanceof Error ? error.message : 'An error occurred'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-2 text-destructive underline"
        >
          Try again
        </button>
      </div>
    )
  }
  
  return null
}
```

## Common Patterns

### Protected Route with Loading

```tsx
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />
  }

  return <>{children}</>
}
```

### Empty State

```tsx
<div className="text-center py-12">
  <p className="text-4xl mb-4">📦</p>
  <h3 className="text-xl font-semibold mb-2">No items found</h3>
  <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
  <Link to="/products" className="text-primary hover:underline">
    Browse products
  </Link>
</div>
```

### Mutation with Optimistic UI

```tsx
const { mutate: updateCart } = useUpdateCartItem()

const handleQuantityChange = (quantity: number) => {
  // Optimistic update already handled by React Query
  updateCart({ cartItemId, quantity })
}
```

## Testing

### Type Checking
```bash
pnpm exec tsc --noEmit
```

### Building
```bash
pnpm build
```

## Performance Tips

1. **Use React.memo() for expensive components**
   ```tsx
   const ProductCard = React.memo(({ product }: Props) => (...))
   ```

2. **Use useCallback for event handlers in lists**
   ```tsx
   const handleClick = useCallback(() => {...}, [dependency])
   ```

3. **Lazy load routes**
   ```tsx
   const LazyPage = React.lazy(() => import('./pages/Heavy'))
   ```

4. **Cache API responses with React Query**
   - Already configured in `queryClient.ts`

5. **Use code splitting**
   - React Router handles this automatically

## Debugging

### React DevTools
The app works with React DevTools for component inspection.

### Network Debugging
Open browser DevTools → Network tab to inspect API calls.

### localStorage
Check authentication state:
```javascript
console.log(JSON.parse(localStorage.getItem('user')))
console.log(localStorage.getItem('token'))
```

## Deployment

### Build for Production
```bash
pnpm build
```

Output is in `dist/` directory.

### Environment Variables
Ensure `VITE_API_URL` is set correctly in production environment.

### Hosting
Can be deployed to any static hosting:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages
- etc.

## Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS](https://tailwindcss.com)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)
- [Axios Documentation](https://axios-http.com)
- [Framer Motion](https://www.framer.com/motion)
