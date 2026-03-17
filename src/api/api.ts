const DATA_URL = new URL('../assets/data.json', import.meta.url).href

type Product = {
  id: number
  name: string
  price: number
  image: string
  description: string
}

type Order = {
  id: number
  items: Array<{ id: number; quantity: number; name: string; price: number }>
  name: string
  email: string
  address: string
}

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(DATA_URL)
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export async function fetchProduct(id: string): Promise<Product> {
  const products = await fetchProducts()
  const numericId = Number(id)
  const product = products.find((p) => p.id === numericId || String(p.id) === id)
  if (!product) throw new Error('Product not found')
  return product
}

export async function submitOrder(order: Omit<Order, 'id'>): Promise<Order> {
  // In this app there is no backend, so we just simulate an order response.
  return {
    id: Date.now(),
    ...order,
  }
}
