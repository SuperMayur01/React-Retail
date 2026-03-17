import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { Button } from './ui/Button'

export default function Header({ totalItems }: { totalItems: number }) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="bg-white shadow-sm border-b dark-mode-transition">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="brand-link">
          <span className="brand-text">React</span>
          <span className="brand-accent">Retail</span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg hover-lift focus-ring nav-link">
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center badge status-error">
                {totalItems}
              </span>
            )}
          </Link>
          
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <Button 
              variant="ghost" 
              onClick={() => {
                if (logout) logout()
                navigate('/')
              }}
              className="text-sm focus-ring"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
