import { useMutation, useQueryClient } from '@tanstack/react-query'
import { submitOrder } from '../api/api'
import { queryKeys } from './queryKeys'

export function useSubmitOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: submitOrder,
    onSuccess: () => {
      // Invalidate products cache to ensure fresh data on next visit
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all })
    },
    onError: (error: Error) => {
      console.error('Order submission failed:', error.message)
    },
  })
}
