import { CartProvider } from '../contexts/CartContext'
import { AuthProvider } from '../contexts/AuthContext'

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </AuthProvider>
  )
}
