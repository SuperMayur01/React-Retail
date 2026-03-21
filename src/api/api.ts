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
  const response = await fetch('http://localhost:3000/products')
  if (!response.ok) throw new Error('Failed to fetch products')
  return response.json()
}

export async function fetchProduct(id: string): Promise<Product> {
  const response = await fetch(`http://localhost:3000/products/${id}`)
  if (!response.ok) throw new Error('Failed to fetch product')
  return response.json()
}

export async function submitOrder(order: Omit<Order, 'id'>): Promise<Order> {
  const response = await fetch('http://localhost:3000/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(order),
  })
  if (!response.ok) throw new Error('Failed to submit order')
  return response.json()
}
