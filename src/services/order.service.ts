import { apiClient } from '../lib/api-client'
import { Order, OrdersResponse, CreateOrderRequest, UpdateOrderStatusRequest, OrderStatus } from '../types/api.types'

interface GetOrdersParams {
  page?: number
  pageSize?: number
}

export const orderService = {
  getOrders: async (params?: GetOrdersParams): Promise<OrdersResponse> => {
    const response = await apiClient.get<OrdersResponse>('/api/orders', {
      params,
    })
    return response.data
  },

  getOrderById: async (orderId: number): Promise<Order> => {
    const response = await apiClient.get<Order>(`/api/orders/${orderId}`)
    return response.data
  },

  createOrder: async (data: CreateOrderRequest): Promise<Order> => {
    const response = await apiClient.post<Order>('/api/orders', data)
    return response.data
  },

  cancelOrder: async (orderId: number): Promise<Order> => {
    const response = await apiClient.patch<Order>(`/api/orders/${orderId}/cancel`)
    return response.data
  },

  // Admin endpoints
  getAllOrders: async (params?: GetOrdersParams): Promise<OrdersResponse> => {
    const response = await apiClient.get<OrdersResponse>('/api/admin/orders', {
      params,
    })
    return response.data
  },

  getOrdersByStatus: async (status: OrderStatus, params?: GetOrdersParams): Promise<OrdersResponse> => {
    const response = await apiClient.get<OrdersResponse>(`/api/admin/orders/status/${status}`, {
      params,
    })
    return response.data
  },

  updateOrderStatus: async (orderId: number, status: OrderStatus): Promise<Order> => {
    const response = await apiClient.patch<Order>(`/api/orders/${orderId}/status`, {
      status,
    } as UpdateOrderStatusRequest)
    return response.data
  },
}
