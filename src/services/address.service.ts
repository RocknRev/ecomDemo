import { apiClient } from '../lib/api-client'
import { Address, CreateAddressRequest, UpdateAddressRequest } from '../types/api.types'

export const addressService = {
  getAddresses: async (): Promise<Address[]> => {
    const response = await apiClient.get<Address[]>('/api/addresses')
    return response.data
  },

  getAddressById: async (id: number): Promise<Address> => {
    const response = await apiClient.get<Address>(`/api/addresses/${id}`)
    return response.data
  },

  createAddress: async (data: CreateAddressRequest): Promise<Address> => {
    const response = await apiClient.post<Address>('/api/addresses', data)
    return response.data
  },

  updateAddress: async (id: number, data: UpdateAddressRequest): Promise<Address> => {
    const response = await apiClient.put<Address>(`/api/addresses/${id}`, data)
    return response.data
  },

  deleteAddress: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/addresses/${id}`)
  },

  setDefaultAddress: async (id: number): Promise<Address> => {
    const response = await apiClient.patch<Address>(`/api/addresses/${id}/default`)
    return response.data
  },
}
