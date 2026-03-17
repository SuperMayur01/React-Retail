import { useProducts } from '../hooks/useProducts'
import ProductGrid from '../components/ProductGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import { Button } from '../components/ui/Button'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

export default function Catalog() {
  const { data: products, isLoading, error, refetch, isRefetching } = useProducts()

  if (isLoading) return <LoadingSpinner />
  if (error) return (
    <div className="text-center py-12">
      <div className="bg-red-100 border border-red-400 text-red-700 p-6 rounded max-w-md mx-auto">
        <p className="font-semibold mb-2">Error loading products</p>
        <p className="text-sm mb-4">{error.message}</p>
        <Button onClick={() => refetch()}>Try Again</Button>
      </div>
    </div>
  )
  if (!products || products.length === 0) return <div className="text-center py-12 text-gray-500">No products available.</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button 
          onClick={() => refetch()} 
          disabled={isRefetching}
          variant="outline"
        >
          {isRefetching ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>
      <ProductGrid products={products} />
    </div>
  )
}
