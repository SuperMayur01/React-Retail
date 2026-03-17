import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import { CartProvider } from '../contexts/CartContext'
import Cart from '../pages/Cart'
import { cartReducer } from '../contexts/CartContext'

type CartAction =
  | { type: 'ADD_ITEM'; payload: { id: number; name: string; price: number; image: string; quantity: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { id: number } }
  | { type: 'CLEAR_CART' }

describe('Cart Integration Tests', () => {
  it('renders empty cart message', () => {
    render(
      <CartProvider>
        <MemoryRouter initialEntries={['/cart']}>
          <Cart />
        </MemoryRouter>
      </CartProvider>
    )
    
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
  })

  it('cart reducer adds item correctly', () => {
    const state = { items: [] }
    const action: CartAction = {
      type: 'ADD_ITEM',
      payload: { id: 1, name: 'Test', price: 10, image: '', quantity: 1 }
    }
    
    const newState = cartReducer(state, action)
    expect(newState.items.length).toBe(1)
    expect(newState.items[0].quantity).toBe(1)
  })
})
