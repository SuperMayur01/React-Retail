import { useParams, Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>()

  return (
    <div className="text-center py-20 max-w-md mx-auto">
      <div className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-8 flex items-center justify-center">
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold mb-4 text-green-800">Order Confirmed!</h1>
      <p className="text-lg mb-8 text-muted-foreground">Thank you for your purchase.</p>
      <div className="bg-muted p-6 rounded-lg mb-8">
        <p className="font-semibold">Order ID: #{orderId}</p>
      </div>
      <Link to="/">
        <Button size="lg">Continue Shopping</Button>
      </Link>
    </div>
  )
}
