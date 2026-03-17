import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { Button } from './ui/Button'
import { formatCurrency } from '../utils/formatCurrency'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useCart()

  const addToCart = () => {
    dispatch({ 
      type: 'ADD_ITEM' as const, 
      payload: { ...product, quantity: 1 } 
    })
  }

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all">
      <Link to={`/product/${product.id}`} className="block card-link">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-64 object-cover group-hover:scale-105 transition-transform"
        />
      </Link>
      <div className="p-6">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
          <Link to={`/product/${product.id}`} className="hover:text-blue-600 card-link">
            {product.name}
          </Link>
        </h3>
        <div className="text-2xl font-bold text-gray-900 mb-4">
          {formatCurrency(product.price)}
        </div>
        <Button onClick={addToCart} className="">
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
