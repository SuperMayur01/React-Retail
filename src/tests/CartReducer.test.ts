import { describe, it, expect } from 'vitest'
import { cartReducer, type CartState } from '../contexts/CartContext'

describe('cartReducer', () => {
  const initialState: CartState = { items: [] }

  it('should add an item to the cart', () => {
    const action = {
      type: 'ADD_ITEM' as const,
      payload: { id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 1 },
    }
    const newState = cartReducer(initialState, action)
    expect(newState.items).toHaveLength(1)
    expect(newState.items[0]).toEqual(action.payload)
  })

  it('should increase quantity when adding existing item', () => {
    const stateWithItem: CartState = {
      items: [{ id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 1 }],
    }
    const action = {
      type: 'ADD_ITEM' as const,
      payload: { id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 2 },
    }
    const newState = cartReducer(stateWithItem, action)
    expect(newState.items).toHaveLength(1)
    expect(newState.items[0].quantity).toBe(3)
  })

  it('should update quantity of existing item', () => {
    const stateWithItem: CartState = {
      items: [{ id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 2 }],
    }
    const action = {
      type: 'UPDATE_QUANTITY' as const,
      payload: { id: 1, quantity: 5 },
    }
    const newState = cartReducer(stateWithItem, action)
    expect(newState.items[0].quantity).toBe(5)
  })

  it('should remove item when quantity is set to 0 or less', () => {
    const stateWithItem: CartState = {
      items: [{ id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 1 }],
    }
    const action = {
      type: 'UPDATE_QUANTITY' as const,
      payload: { id: 1, quantity: 0 },
    }
    const newState = cartReducer(stateWithItem, action)
    expect(newState.items).toHaveLength(0)
  })

  it('should remove specific item from cart', () => {
    const stateWithItems: CartState = {
      items: [
        { id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 1 },
        { id: 2, name: 'Product 2', price: 200, image: 'img2.jpg', quantity: 1 },
      ],
    }
    const action = {
      type: 'REMOVE_ITEM' as const,
      payload: { id: 1 },
    }
    const newState = cartReducer(stateWithItems, action)
    expect(newState.items).toHaveLength(1)
    expect(newState.items[0].id).toBe(2)
  })

  it('should clear all items from cart', () => {
    const stateWithItems: CartState = {
      items: [
        { id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 2 },
        { id: 2, name: 'Product 2', price: 200, image: 'img2.jpg', quantity: 1 },
      ],
    }
    const action = { type: 'CLEAR_CART' as const }
    const newState = cartReducer(stateWithItems, action)
    expect(newState.items).toHaveLength(0)
  })

  it('should handle unknown action types', () => {
    const stateWithItem: CartState = {
      items: [{ id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 1 }],
    }
    const action = { type: 'UNKNOWN' } as { type: string }
    const newState = cartReducer(stateWithItem, action)
    expect(newState).toEqual(stateWithItem)
  })

  it('should allow multiple items with different IDs', () => {
    let state = initialState
    
    state = cartReducer(state, {
      type: 'ADD_ITEM' as const,
      payload: { id: 1, name: 'Product 1', price: 100, image: 'img.jpg', quantity: 1 },
    })
    
    state = cartReducer(state, {
      type: 'ADD_ITEM' as const,
      payload: { id: 2, name: 'Product 2', price: 200, image: 'img2.jpg', quantity: 2 },
    })
    
    state = cartReducer(state, {
      type: 'ADD_ITEM' as const,
      payload: { id: 3, name: 'Product 3', price: 300, image: 'img3.jpg', quantity: 1 },
    })
    
    expect(state.items).toHaveLength(3)
    expect(state.items.map(item => item.id)).toEqual([1, 2, 3])
  })
})
