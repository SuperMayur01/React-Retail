import { ProtectedRoute } from './ProtectedRoute'
import OrderConfirmation from '../pages/OrderConfirmation'

export function ProtectedOrderConfirmation() {
  return (
    <ProtectedRoute>
      <OrderConfirmation />
    </ProtectedRoute>
  )
}
