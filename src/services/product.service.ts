import { apiClient } from '../lib/api-client'
import { Product, ProductsResponse, CreateProductRequest, UpdateProductRequest } from '../types/api.types'

interface GetProductsParams {
  page?: number
  pageSize?: number
  search?: string
  categoryId?: string
}

export const productService = {
  getProducts: async (params?: GetProductsParams): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>('/api/products', {
      params,
    })
    return response.data
  },

  getProductById: async (id: number): Promise<Product> => {
    const response = await apiClient.get<Product>(`/api/products/${id}`)
    return response.data
  },

  getProductBySlug: async (slug: string): Promise<Product> => {
    const response = await apiClient.get<Product>(`/api/products/${slug}`)
    return response.data
  },

  createProduct: async (data: CreateProductRequest): Promise<Product> => {
    const response = await apiClient.post<Product>('/api/products', data)
    return response.data
  },

  updateProduct: async (id: number, data: UpdateProductRequest): Promise<Product> => {
    const response = await apiClient.put<Product>(`/api/products/${id}`, data)
    return response.data
  },

  deleteProduct: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/products/${id}`)
  },
}
