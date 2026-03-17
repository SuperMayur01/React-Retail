import { describe, it, expect } from 'vitest'
import { formatCurrency } from '../utils/formatCurrency'

describe('formatCurrency', () => {
  it('should format currency with dollar sign', () => {
    const result = formatCurrency(100)
    expect(result).toBe('$100.00')
  })

  it('should handle decimal values', () => {
    const result = formatCurrency(99.99)
    expect(result).toBe('$99.99')
  })

  it('should handle zero', () => {
    const result = formatCurrency(0)
    expect(result).toBe('$0.00')
  })

  it('should handle large numbers', () => {
    const result = formatCurrency(1234567.89)
    expect(result).toBe('$1,234,567.89')
  })

  it('should handle rounding', () => {
    const result = formatCurrency(99.999)
    expect(result).toBe('$100.00')
  })

  it('should always include two decimal places', () => {
    const result = formatCurrency(50)
    expect(result).toBe('$50.00')
  })
})
