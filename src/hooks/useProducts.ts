import { useQuery } from '@tanstack/react-query'
import { fetchProducts, fetchProduct } from '../api/api'
import { queryKeys } from './queryKeys'

export function useProducts() {
  return useQuery({
    queryKey: queryKeys.products.list(),
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  })
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => fetchProduct(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}
