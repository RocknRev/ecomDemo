// Auth
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  firstName: string
  lastName: string
}

export interface AuthResponse {
  user: UserProfile
  token: string
}

// User
export interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  createdAt: string
  updatedAt: string
}

export interface UpdateProfileRequest {
  firstName?: string
  lastName?: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

// Product
export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  cost: number
  stock: number
  sku: string
  image: string
  images: string[]
  categoryId: string
  category?: Category
  ratings: number
  reviews: number
  createdAt: string
  updatedAt: string
}

export interface ProductsResponse {
  data: Product[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface CreateProductRequest {
  name: string
  description: string
  price: number
  cost: number
  stock: number
  sku: string
  categoryId: string
}

export interface UpdateProductRequest {
  name?: string
  description?: string
  price?: number
  cost?: number
  stock?: number
  categoryId?: string
}

// Category
export interface Category {
  id: string
  name: string
  description?: string
  slug: string
  createdAt: string
  updatedAt: string
}

export interface CreateCategoryRequest {
  name: string
  description?: string
}

export interface UpdateCategoryRequest {
  name?: string
  description?: string
}

// Cart
export interface CartItem {
  id: string
  productId: string
  product?: Product
  quantity: number
  price: number
  createdAt: string
  updatedAt: string
}

export interface Cart {
  id: string
  userId: string
  items: CartItem[]
  total: number
  createdAt: string
  updatedAt: string
}

export interface AddToCartRequest {
  productId: string
  quantity: number
}

export interface UpdateCartItemRequest {
  quantity: number
}

// Address
export interface Address {
  id: string
  userId: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
  createdAt: string
  updatedAt: string
}

export interface CreateAddressRequest {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface UpdateAddressRequest {
  street?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
}

// Order
export enum OrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  product?: Product
  quantity: number
  price: number
  createdAt: string
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  total: number
  shippingAddress: Address
  items: OrderItem[]
  paymentId?: string
  createdAt: string
  updatedAt: string
}

export interface OrdersResponse {
  data: Order[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface CreateOrderRequest {
  addressId: string
  items: Array<{
    productId: string
    quantity: number
  }>
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus
}

// Payment
export interface CreatePaymentRequest {
  orderId: string
  amount: number
  paymentMethod: string
}

export interface PaymentResponse {
  id: string
  orderId: string
  amount: number
  status: string
  createdAt: string
}

// Admin
export interface DashboardResponse {
  totalOrders: number
  totalRevenue: number
  totalProducts: number
  totalCustomers: number
  recentOrders: Order[]
}

// Error Response
export interface ErrorResponse {
  message: string
  code?: string
  details?: Record<string, string>
}
