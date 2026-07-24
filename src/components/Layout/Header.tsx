import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, Menu } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useState } from 'react'

const Header: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/auth/login')
  }

  return (
    <header className="border-b border-border sticky top-0 bg-background z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">EC</span>
            </div>
            <span className="font-semibold text-lg hidden sm:inline">Store</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex gap-8">
            <Link to="/products" className="text-foreground/70 hover:text-foreground transition">
              Products
            </Link>
            <a href="#" className="text-foreground/70 hover:text-foreground transition">
              Categories
            </a>
            <a href="#" className="text-foreground/70 hover:text-foreground transition">
              About
            </a>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="relative p-2 hover:bg-secondary rounded-lg transition">
                  <ShoppingCart size={20} />
                  <span className="absolute top-1 right-1 w-4 h-4 bg-destructive rounded-full text-xs text-destructive-foreground flex items-center justify-center font-semibold">
                    0
                  </span>
                </Link>

                <div className="relative group">
                  <button className="p-2 hover:bg-secondary rounded-lg transition">
                    <User size={20} />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="p-4">
                      <p className="text-sm text-muted-foreground">Signed in as</p>
                      <p className="font-semibold">{user?.email}</p>
                    </div>
                    <div className="border-t border-border p-2">
                      <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-secondary rounded transition">
                        Profile
                      </Link>
                      <Link to="/addresses" className="block px-4 py-2 text-sm hover:bg-secondary rounded transition">
                        Addresses
                      </Link>
                      <Link to="/orders" className="block px-4 py-2 text-sm hover:bg-secondary rounded transition">
                        Orders
                      </Link>
                      <div className="border-t border-border mt-2 pt-2">
                        <Link to="/admin/dashboard" className="block px-4 py-2 text-sm hover:bg-secondary rounded transition">
                          Admin Dashboard
                        </Link>
                        <Link to="/admin/orders" className="block px-4 py-2 text-sm hover:bg-secondary rounded transition">
                          Manage Orders
                        </Link>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-secondary rounded transition text-destructive"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/auth/login" className="text-sm font-medium hover:underline">
                  Sign In
                </Link>
                <Link to="/auth/register" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-sm">
                  Sign Up
                </Link>
              </>
            )}

            {/* Mobile menu button */}
            <button className="md:hidden p-2 hover:bg-secondary rounded-lg transition" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border pt-4 flex flex-col gap-2">
            <Link to="/products" className="px-4 py-2 hover:bg-secondary rounded transition">
              Products
            </Link>
            <a href="#" className="px-4 py-2 hover:bg-secondary rounded transition">
              Categories
            </a>
            <a href="#" className="px-4 py-2 hover:bg-secondary rounded transition">
              About
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
