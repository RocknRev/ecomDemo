# ECommerce Frontend

A modern, mobile-first ecommerce frontend built with **React 18**, **TypeScript**, **Vite**, **React Router**, **TanStack Query**, and **Tailwind CSS**.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v7** - Client-side routing
- **TypeScript** - Type safety
- **TanStack Query (React Query)** - Server state management & caching
- **Axios** - HTTP client
- **Tailwind CSS v4** - Styling
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Framer Motion** - Animations
- **shadcn/ui** - UI components (via Radix UI)
- **Lucide Icons** - Icon library

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components (Button, Input, Skeleton, etc.)
│   ├── Layout/          # Layout wrapper, Header, Footer
│   └── Common/          # Common components
├── pages/               # Page components (route-mapped)
├── services/            # API service layer (modular by domain)
├── hooks/               # Custom hooks (useProducts, useCart, etc.)
├── contexts/            # React Context providers (Auth)
├── types/               # TypeScript type definitions
├── lib/                 # Utilities and helpers
│   ├── api-client.ts   # Axios instance with interceptors
│   ├── query-client.ts # React Query configuration
│   └── utils.ts        # Helper functions
├── styles/              # Global styles
└── App.tsx              # Root component with routing
```

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm

### Installation

1. Install dependencies:

```bash
pnpm install
```

2. Create a `.env.local` file from `.env.example`:

```bash
cp .env.example .env.local
```

3. Update `VITE_API_URL` in `.env.local` to point to your backend API:

```env
VITE_API_URL=http://localhost:3001/api
```

### Development

Start the development server:

```bash
pnpm dev
```

The app will be available at `http://localhost:3002` (or another port if 3002 is busy).

### Building for Production

Build the app:

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## Features

### Customer Features

- **Authentication**: Register, login, logout
- **Product Browsing**: Browse products with pagination, search, and filtering
- **Product Details**: View detailed product information
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout**: Shipping address selection, order creation
- **Order Management**: View order history, order details, cancel orders
- **User Profile**: View/edit profile, manage addresses, change password

### Admin Features

- **Product Management**: Create, update, delete products
- **Category Management**: Manage product categories
- **Order Management**: View all orders, update order status, cancel orders
- **Customer Management**: View customer information
- **Dashboard**: Analytics overview

## API Integration

The frontend integrates with a REST API following the OpenAPI specification. All API calls are made through a centralized service layer in `src/services/`, with each domain having its own service file:

- `auth.service.ts` - Authentication endpoints
- `product.service.ts` - Product CRUD operations
- `cart.service.ts` - Shopping cart management
- `order.service.ts` - Order management
- `category.service.ts` - Category management
- `address.service.ts` - Address management

### API Client

The API client is configured in `src/lib/api-client.ts` with:

- Base URL from `VITE_API_URL` environment variable
- JWT token injection in request headers
- 401 handling (redirects to login on auth failure)
- Error interceptors for consistent error handling

## Authentication

- JWT tokens are stored in localStorage
- Auth context (`AuthContext.tsx`) manages global auth state
- Protected routes redirect unauthenticated users to `/auth/login`
- Token is automatically included in all API requests via axios interceptor

## Data Fetching & Caching

- **TanStack Query** manages server state with intelligent caching
- Queries are automatically refetched on window focus
- Mutations invalidate related queries on success
- Configurable stale time and garbage collection times

## Styling

- **Tailwind CSS v4** with custom design tokens
- Mobile-first responsive design
- Dark mode support via CSS variables
- Design tokens defined in `src/styles/globals.css`

## Form Validation

- **React Hook Form** for form state management
- **Zod** for schema validation
- Real-time validation with error messages

## Environment Variables

Create a `.env.local` file:

```env
VITE_API_URL=http://localhost:3001/api
```

## Development Guidelines

### Component Structure

- Keep components small and focused
- Use custom hooks for logic reuse
- Prefer composition over large prop drilling
- Use React.memo() for expensive components

### API Calls

- Always use the service layer (`src/services/`)
- Use custom hooks (from `src/hooks/`) for API calls
- Let TanStack Query handle caching and synchronization
- Handle errors gracefully with user-friendly messages

### Styling

- Use Tailwind utility classes
- Use design tokens (CSS variables) for consistency
- Avoid inline styles
- Use the `cn()` utility for conditional classes

## Performance Optimization

- Code splitting via React Router
- Image lazy loading
- Memoization for expensive components
- Efficient query caching strategies
- Skeleton loading states for better UX

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT
