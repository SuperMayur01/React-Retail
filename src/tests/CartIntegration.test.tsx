import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CartProvider, useCart } from '../contexts/CartContext'
import { AuthProvider, useAuth } from '../contexts/AuthContext'
import { BrowserRouter } from 'react-router-dom'
import Cart from '../pages/Cart'
import React from 'react'

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            {component}
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}

// Helper component to initialize cart with items and log in user
const CartInitializer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { dispatch } = useCart()
  const { dispatch: authDispatch } = useAuth()
  
  React.useEffect(() => {
    // Log in user
    authDispatch({
      type: 'LOGIN' as const,
      payload: { token: 'test-token', user: { id: '1', email: 'test@example.com' } }
    })
    
    // Add items to cart
    dispatch({
      type: 'ADD_ITEM',
      payload: { id: 1, name: 'Test Product', price: 10.99, image: 'test.jpg', quantity: 1 }
    })
    dispatch({
      type: 'ADD_ITEM',
      payload: { id: 2, name: 'Another Product', price: 15.99, image: 'test2.jpg', quantity: 2 }
    })
  }, [dispatch, authDispatch])
  
  return <>{children}</>
}

describe('Cart Integration', () => {
  it('should display empty cart message when no items', () => {
    renderWithProviders(<Cart />)
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
  })

  it('should display cart items and totals when items are present', () => {
    renderWithProviders(
      <CartInitializer>
        <Cart />
      </CartInitializer>
    )
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('Another Product')).toBeInTheDocument()
    expect(screen.getByText('$10.99')).toBeInTheDocument()
    expect(screen.getByText('$15.99')).toBeInTheDocument()
    // Subtotal: 1*10.99 + 2*15.99 = 42.97
    expect(screen.getByText(/Subtotal:.*\$42.97/, )).toBeInTheDocument()
  })

  it('should allow updating item quantity', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <CartInitializer>
        <Cart />
      </CartInitializer>
    )
    
    // Find the first item's + button and click it twice
    const increaseButtons = screen.getAllByRole('button', { name: '+' })
    await user.click(increaseButtons[0])
    await user.click(increaseButtons[0])
    
    // Subtotal should now be: 3*10.99 + 2*15.99 = 64.95
    expect(screen.getByText(/Subtotal:.*\$64.95/)).toBeInTheDocument()
  })

  it('should allow removing items from cart', async () => {
    const user = userEvent.setup()
    renderWithProviders(
      <CartInitializer>
        <Cart />
      </CartInitializer>
    )
    
    const removeButtons = screen.getAllByRole('button', { name: /remove/i })
    await user.click(removeButtons[0])
    
    expect(screen.queryByText('Test Product')).not.toBeInTheDocument()
    expect(screen.getByText('Another Product')).toBeInTheDocument()
  })

  it('should navigate to checkout when checkout button is clicked', async () => {
    renderWithProviders(
      <CartInitializer>
        <Cart />
      </CartInitializer>
    )
    
    const checkoutButton = screen.getByRole('link', { name: /proceed to checkout/i })
    expect(checkoutButton).toHaveAttribute('href', '/checkout')
  })
})