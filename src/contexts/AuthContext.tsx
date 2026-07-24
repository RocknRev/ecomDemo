import React, { createContext, useContext, useEffect, useState } from 'react'
import { UserProfile } from '../types/api.types'

interface AuthContextType {
  user: UserProfile | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, firstName: string, lastName: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const savedToken = localStorage.getItem('token')

    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser))
        setToken(savedToken)
      } catch (error) {
        console.error('Failed to parse saved user:', error)
        localStorage.removeItem('user')
        localStorage.removeItem('token')
      }
    }

    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const { authService } = await import('../services/auth.service')
    const response = await authService.login(email, password)
    setUser(response.user)
    setToken(response.token)
    localStorage.setItem('user', JSON.stringify(response.user))
    localStorage.setItem('token', response.token)
  }

  const register = async (email: string, password: string, firstName: string, lastName: string) => {
    const { authService } = await import('../services/auth.service')
    const response = await authService.register(email, password, firstName, lastName)
    setUser(response.user)
    setToken(response.token)
    localStorage.setItem('user', JSON.stringify(response.user))
    localStorage.setItem('token', response.token)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: !!user && !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
