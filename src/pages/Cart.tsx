import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { Button } from '../components/ui/Button'
import { formatCurrency } from '../utils/formatCurrency'

export default function Cart() {
  const { state, dispatch, subtotal } = useCart()
  const { state: authState } = useAuth()

  if (state.items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link to="/">
          <Button size="lg" className="w-full">Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="space-y-4 mb-8">
        {state.items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4 card hover-lift">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-muted">{formatCurrency(item.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => dispatch({ type: 'UPDATE_QUANTITY' as const, payload: { id: item.id, quantity: item.quantity - 1 } })}
              >
                -
              </Button>
              <span className="w-12 text-center font-semibold">{item.quantity}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => dispatch({ type: 'UPDATE_QUANTITY' as const, payload: { id: item.id, quantity: item.quantity + 1 } })}
              >
                +
              </Button>
            </div>
            <Button
              variant="ghost"
              onClick={() => dispatch({ type: 'REMOVE_ITEM' as const, payload: { id: item.id } })}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <div className="text-2xl font-bold mb-4">Subtotal: {formatCurrency(subtotal)}</div>
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          {authState.isLoggedIn ? (
            <Link to="/checkout">
              <Button size="lg" className="flex-1 w-full">Proceed to Checkout</Button>
            </Link>
          ) : (
            <Link to="/login" className="flex-1">
              <Button size="lg" className="w-full">Login to Checkout</Button>
            </Link>
          )}
          <Link to="/">
            <Button variant="outline" size="lg" className="w-full">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
