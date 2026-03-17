import { useParams, Link } from 'react-router-dom'
import { useProduct } from '../hooks/useProducts'
import { useCart } from '../contexts/CartContext'
import { Button } from '../components/ui/Button'
import LoadingSpinner from '../components/LoadingSpinner'
import { formatCurrency } from '../utils/formatCurrency'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const { data: product, isLoading, error, refetch, isRefetching } = useProduct(id!)
  const { dispatch } = useCart()

  if (isLoading) return <LoadingSpinner />
  if (error || !product) return (
    <div className="text-center py-12">
      <div className="bg-red-100 border border-red-400 text-red-700 p-6 rounded max-w-md mx-auto">
        <p className="font-semibold mb-2">Product not found</p>
        <p className="text-sm mb-4">{error?.message || 'The product you are looking for is not available.'}</p>
        <Link to="/">
          <Button>Back to Catalog</Button>
        </Link>
      </div>
    </div>
  )

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM' as const, payload: { 
      id: product.id, 
      name: product.name, 
      price: product.price, 
      image: product.image,
      quantity: 1 
    }})
  }

  return (
    <>
      <Link to="/" className="absolute top-4 left-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">&larr; Back to catalog</Link>
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-screen">
      
      <div className="grid md:grid-cols-2 gap-8">
        <img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded-lg" />
        
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <div className="text-4xl font-bold text-gray-900 mb-6">{formatCurrency(product.price)}</div>
          <div className="flex gap-2 mb-4">
            <Button onClick={addToCart} size="lg" className="flex-1">
              Add to Cart
            </Button>
            <Button 
              onClick={() => refetch()} 
              disabled={isRefetching}
              variant="outline"
              size="lg"
            >
              {isRefetching ? '...' : '↻'}
            </Button>
          </div>
          <p className="text-gray-600 leading-relaxed">
            {product.description || 'No description available.'}
          </p>
        </div>
      </div>
    </div>
    </>
  )
}
