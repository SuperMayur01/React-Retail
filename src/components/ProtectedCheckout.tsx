import { ProtectedRoute } from './ProtectedRoute'
import Checkout from '../pages/Checkout'

export function ProtectedCheckout() {
  return (
    <ProtectedRoute>
      <Checkout />
    </ProtectedRoute>
  )
}
