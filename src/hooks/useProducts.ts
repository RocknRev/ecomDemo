import { useQuery, useMutation } from '@tanstack/react-query'
import { productService } from '../services/product.service'
import { queryClient } from '../lib/query-client'

interface UseProductsParams {
  page?: number
  pageSize?: number
  search?: string
  categoryId?: string
}

export const useProducts = (params?: UseProductsParams) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getProducts(params),
  })
}

export const useProductById = (id: number | string) => {
  const numId = typeof id === 'string' ? parseInt(id, 10) : id
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProductById(numId),
    enabled: !!id,
  })
}

export const useProductBySlug = (slug: string) => {
  return useQuery({
    queryKey: ['product', 'slug', slug],
    queryFn: () => productService.getProductBySlug(slug),
    enabled: !!slug,
  })
}

export const useCreateProduct = () => {
  return useMutation({
    mutationFn: (data: any) => productService.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}

export const useUpdateProduct = () => {
  return useMutation({
    mutationFn: ({ id, data }: { id: number | string; data: any }) => {
      const numId = typeof id === 'string' ? parseInt(id, 10) : id
      return productService.updateProduct(numId, data)
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      queryClient.invalidateQueries({ queryKey: ['product', data.id] })
    },
  })
}

export const useDeleteProduct = () => {
  return useMutation({
    mutationFn: (id: number | string) => {
      const numId = typeof id === 'string' ? parseInt(id, 10) : id
      return productService.deleteProduct(numId)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}
