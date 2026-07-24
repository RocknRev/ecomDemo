import { useQuery, useMutation } from '@tanstack/react-query'
import { orderService } from '../services/order.service'
import { queryClient } from '../lib/query-client'
import { OrderStatus } from '../types/api.types'

interface UseOrdersParams {
  page?: number
  pageSize?: number
}

export const useOrders = (params?: UseOrdersParams) => {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => orderService.getOrders(params),
  })
}

export const useOrderById = (orderId: number | string) => {
  const numId = typeof orderId === 'string' ? parseInt(orderId, 10) : orderId
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => orderService.getOrderById(numId),
    enabled: !!orderId,
  })
}

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: (data: any) => orderService.createOrder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

export const useCancelOrder = () => {
  return useMutation({
    mutationFn: (orderId: number | string) => {
      const numId = typeof orderId === 'string' ? parseInt(orderId, 10) : orderId
      return orderService.cancelOrder(numId)
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      queryClient.invalidateQueries({ queryKey: ['order', data.id] })
    },
  })
}

export const useAllOrders = (params?: UseOrdersParams) => {
  return useQuery({
    queryKey: ['orders', 'admin', params],
    queryFn: () => orderService.getAllOrders(params),
  })
}

export const useOrdersByStatus = (status: OrderStatus, params?: UseOrdersParams) => {
  return useQuery({
    queryKey: ['orders', 'admin', 'status', status, params],
    queryFn: () => orderService.getOrdersByStatus(status, params),
  })
}

export const useUpdateOrderStatus = () => {
  return useMutation({
    mutationFn: ({ orderId, status }: { orderId: number | string; status: OrderStatus }) => {
      const numId = typeof orderId === 'string' ? parseInt(orderId, 10) : orderId
      return orderService.updateOrderStatus(numId, status)
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      queryClient.invalidateQueries({ queryKey: ['order', data.id] })
    },
  })
}
