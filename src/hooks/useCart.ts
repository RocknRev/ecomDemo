import { useQuery, useMutation } from '@tanstack/react-query'
import { cartService } from '../services/cart.service'
import { queryClient } from '../lib/query-client'

export const useCart = () => {
  return useQuery({
    queryKey: ['cart'],
    queryFn: () => cartService.getCart(),
  })
}

export const useAddToCart = () => {
  return useMutation({
    mutationFn: ({ productId, quantity }: { productId: number | string; quantity: number }) => {
      const numId = typeof productId === 'string' ? parseInt(productId, 10) : productId
      return cartService.addToCart(numId, quantity)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

export const useUpdateCartItem = () => {
  return useMutation({
    mutationFn: ({ cartItemId, quantity }: { cartItemId: number | string; quantity: number }) => {
      const numId = typeof cartItemId === 'string' ? parseInt(cartItemId, 10) : cartItemId
      return cartService.updateCartItem(numId, quantity)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

export const useRemoveCartItem = () => {
  return useMutation({
    mutationFn: (cartItemId: number | string) => {
      const numId = typeof cartItemId === 'string' ? parseInt(cartItemId, 10) : cartItemId
      return cartService.removeCartItem(numId)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}

export const useClearCart = () => {
  return useMutation({
    mutationFn: () => cartService.clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] })
    },
  })
}
