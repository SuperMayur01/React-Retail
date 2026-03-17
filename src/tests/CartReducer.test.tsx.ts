import { describe, it, expect } from 'vitest'
import { cartReducer } from '../contexts/CartContext'

type CartAction =
  | { type: 'ADD_ITEM'; payload: { id: number; name: string; price: number; image: string; quantity: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { id: number } }
  | { type: 'CLEAR_CART' }

// Unit test for reducer
describe('Cart Reducer', () => {
  it('should add new item to empty cart', () => {
    const initialState = { items: [] }
    const action: CartAction = {
      type: 'ADD_ITEM',
      payload: { id: 1, name: 'Test Product', price: 10, image: '', quantity: 1 }
    }
    
    const newState = cartReducer(initialState, action)
    
    expect(newState.items).toHaveLength(1)
    expect(newState.items[0].quantity).toBe(1)
  })

  it('should increment quantity for existing item', () => {
    const initialState = {
      items: [{ id: 1, name: 'Test', price: 10, image: '', quantity: 1 }]
    }
    const action: CartAction = {
      type: 'ADD_ITEM',
      payload: { id: 1, name: 'Test', price: 10, image: '', quantity: 2 }
    }
    
    const newState = cartReducer(initialState, action)
    
    expect(newState.items[0].quantity).toBe(3)
  })
})
