import { apiClient } from '../lib/api-client'
import { Cart, AddToCartRequest, UpdateCartItemRequest } from '../types/api.types'

export const cartService = {
  getCart: async (): Promise<Cart> => {
    const response = await apiClient.get<Cart>('/api/cart')
    return response.data
  },

  addToCart: async (productId: number, quantity: number): Promise<Cart> => {
    const response = await apiClient.post<Cart>('/api/cart/items', {
      productId: productId.toString(),
      quantity,
    } as AddToCartRequest)
    return response.data
  },

  updateCartItem: async (cartItemId: number, quantity: number): Promise<Cart> => {
    const response = await apiClient.put<Cart>(`/api/cart/items/${cartItemId}`, {
      quantity,
    } as UpdateCartItemRequest)
    return response.data
  },

  removeCartItem: async (cartItemId: number): Promise<Cart> => {
    const response = await apiClient.delete<Cart>(`/api/cart/items/${cartItemId}`)
    return response.data
  },

  clearCart: async (): Promise<void> => {
    await apiClient.post('/api/cart/clear')
  },
}
