import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, User, Crown } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import LoginModal from './LoginModal'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const { isAuthenticated, user, isPremium, logout } = useUser()
  const location = useLocation()

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Generate', path: '/generate' },
    { name: 'Discover', path: '/discover' },
    { name: 'Saved', path: '/saved' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className="bg-surface shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="font-bold text-lg text-text-primary hidden sm:block">
                Vitality Blend AI
              </span>
              <span className="font-bold text-lg text-text-primary sm:hidden">
                Vitality
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center space-x-3">
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  {isPremium && (
                    <Crown className="w-5 h-5 text-accent" />
                  )}
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-text-secondary" />
                    <span className="text-sm font-medium text-text-primary">
                      {user?.name || 'User'}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="text-sm text-text-secondary hover:text-text-primary"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="btn-primary text-sm"
                >
                  Sign In
                </button>
              )}
              {!isPremium && (
                <Link
                  to="/premium"
                  className="bg-accent text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-all duration-200 text-sm"
                >
                  Go Premium
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-50"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-text-primary" />
              ) : (
                <Menu className="w-6 h-6 text-text-primary" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      isActive(item.path)
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Auth */}
                <div className="pt-3 border-t border-gray-100 mt-3">
                  {isAuthenticated ? (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 px-4 py-2">
                        {isPremium && <Crown className="w-5 h-5 text-accent" />}
                        <User className="w-5 h-5 text-text-secondary" />
                        <span className="text-sm font-medium text-text-primary">
                          {user?.name || 'User'}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          logout()
                          setIsMenuOpen(false)
                        }}
                        className="w-full text-left px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-gray-50 rounded-lg"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setShowLoginModal(true)
                        setIsMenuOpen(false)
                      }}
                      className="w-full btn-primary"
                    >
                      Sign In
                    </button>
                  )}
                  {!isPremium && (
                    <Link
                      to="/premium"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full mt-2 bg-accent text-white px-4 py-3 rounded-lg font-medium hover:opacity-90 transition-all duration-200 text-center"
                    >
                      Go Premium
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </>
  )
}

export default Navbar