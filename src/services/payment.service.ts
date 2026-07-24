import { apiClient } from '../lib/api-client'
import type { PaymentResponse } from '../types/api.types'

export const paymentService = {
  createPayment: async (data: {
    orderId: number
    amount: number
    paymentMethod: string
  }) => {
    const response = await apiClient.post<{ data: PaymentResponse }>(
      '/api/payments/create',
      data
    )
    return response.data.data
  },

  verifyPayment: async (data: {
    paymentId: string
    transactionId: string
  }) => {
    const response = await apiClient.post<{ data: PaymentResponse }>(
      '/api/payments/verify',
      data
    )
    return response.data.data
  },

  getPayment: async (paymentId: number) => {
    const response = await apiClient.get<{ data: PaymentResponse }>(
      `/api/payments/${paymentId}`
    )
    return response.data.data
  },
}
