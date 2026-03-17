import { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import LoadingSpinner from '../components/LoadingSpinner'
import { formatCurrency } from '../utils/formatCurrency'
import { useSubmitOrder } from '../hooks/useSubmitOrder'

interface OrderForm {
  name: string
  email: string
  address: string
}

interface FormErrors {
  name?: string
  email?: string
  address?: string
}

export default function Checkout() {
  const [formData, setFormData] = useState<OrderForm>({
    name: '',
    email: '',
    address: '',
  })
  const [formErrors, setFormErrors] = useState<FormErrors>({})
  const { state: cartState, dispatch, subtotal } = useCart()
  const navigate = useNavigate()
  const mutation = useSubmitOrder()

  const validateForm = (): boolean => {
    const errors: FormErrors = {}
    
    if (!formData.name.trim()) {
      errors.name = 'Full name is required'
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address'
    }
    
    if (!formData.address.trim()) {
      errors.address = 'Shipping address is required'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (field: keyof OrderForm, value: string) => {
    setFormData({ ...formData, [field]: value })
    // Clear error for this field when user starts typing
    if (formErrors[field]) {
      setFormErrors({ ...formErrors, [field]: undefined })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    mutation.mutate(
      {
        items: cartState.items,
        ...formData,
      },
      {
        onSuccess: (data) => {
          dispatch({ type: 'CLEAR_CART' as const })
          navigate(`/order-confirmation/${data.id}`)
        },
      }
    )
  }

  // Handle empty cart
  if (cartState.items.length === 0 && !mutation.isPending) {
    return (
      <div className="text-center py-12 max-w-md mx-auto">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-600 mb-8">Add some items before checking out</p>
        <Link to="/">
          <Button size="lg">Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  if (mutation.isPending) return <LoadingSpinner />

  return (
    <div className="max-w-2xl mx-auto space-y-8 py-8">
      <h1 className="text-3xl font-bold">Checkout</h1>
      
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        {cartState.items.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No items in your order</p>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {cartState.items.map(item => (
                <div key={item.id} className="flex justify-between items-center border-b pb-2">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="text-2xl font-bold text-right border-t pt-4">
              Total: {formatCurrency(subtotal)}
            </div>
          </>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 card p-6">
        <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
        
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <Input
            id="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className={formErrors.name ? 'border-red-500' : ''}
            disabled={mutation.isPending}
          />
          {formErrors.name && (
            <p className="text-red-600 text-sm mt-1">{formErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={formErrors.email ? 'border-red-500' : ''}
            disabled={mutation.isPending}
          />
          {formErrors.email && (
            <p className="text-red-600 text-sm mt-1">{formErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium mb-1">
            Shipping Address <span className="text-red-500">*</span>
          </label>
          <Input
            id="address"
            placeholder="Enter your shipping address"
            value={formData.address}
            onChange={(e) => handleChange('address', e.target.value)}
            className={formErrors.address ? 'border-red-500' : ''}
            disabled={mutation.isPending}
          />
          {formErrors.address && (
            <p className="text-red-600 text-sm mt-1">{formErrors.address}</p>
          )}
        </div>

        {mutation.isError && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            <p className="font-semibold">Error submitting order</p>
            <p className="text-sm mt-1">{mutation.error?.message || 'An unexpected error occurred. Please try again.'}</p>
          </div>
        )}

        {mutation.isSuccess && (
          <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            <p className="font-semibold">✓ Order submitted successfully!</p>
            <p className="text-sm mt-1">Redirecting to confirmation page...</p>
          </div>
        )}

        <Button 
          type="submit" 
          className="w-full" 
          disabled={mutation.isPending || mutation.isSuccess || cartState.items.length === 0}
        >
          {mutation.isPending ? 'Submitting Order...' : 'Place Order'}
        </Button>

        <Link to="/">
          <Button variant="outline" className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </form>
    </div>
  )
}
