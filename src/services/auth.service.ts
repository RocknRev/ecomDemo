import { apiClient } from '../lib/api-client'
import { LoginRequest, RegisterRequest, AuthResponse, UserProfile } from '../types/api.types'

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/api/auth/login', {
      email,
      password,
    } as LoginRequest)
    return response.data
  },

  register: async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/api/auth/register', {
      email,
      password,
      firstName,
      lastName,
    } as RegisterRequest)
    return response.data
  },

  getCurrentUser: async (): Promise<UserProfile> => {
    const response = await apiClient.get<UserProfile>('/api/users/me')
    return response.data
  },

  updateProfile: async (data: any): Promise<UserProfile> => {
    const response = await apiClient.put<UserProfile>('/api/users/me', data)
    return response.data
  },

  changePassword: async (oldPassword: string, newPassword: string): Promise<void> => {
    await apiClient.put('/api/users/change-password', {
      oldPassword,
      newPassword,
    })
  },
}
