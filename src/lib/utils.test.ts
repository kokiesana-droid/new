import { cn, isApiError, manageLoading } from './utils'

describe('utils', () => {
  describe('cn', () => {
    test('merges class names', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2')
    })

    test('handles conditional classes', () => {
      expect(cn('base', true && 'conditional')).toBe('base conditional')
      expect(cn('base', false && 'conditional')).toBe('base')
    })
  })

  describe('isApiError', () => {
    test('returns true for error objects', () => {
      expect(isApiError({ error: 'test error' })).toBe(true)
    })

    test('returns false for non-error objects', () => {
      expect(isApiError({ message: 'success' })).toBe(false)
      expect(isApiError(null)).toBe(false)
      expect(isApiError('string')).toBe(false)
    })
  })

  describe('manageLoading', () => {
    test('manages loading state during async operation', async () => {
      const setState = vi.fn()
      const callback = vi.fn().mockResolvedValue('result')

      await manageLoading('key', setState, callback)

      expect(setState).toHaveBeenCalledWith(expect.any(Function))
      expect(callback).toHaveBeenCalled()
    })
  })
})