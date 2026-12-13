import { ref } from 'vue'
import type { useKanmonAlert } from './useKanmonAlert'

export type KanmonAlertController = ReturnType<typeof useKanmonAlert>

export interface KanmonActionOptions<T> {
  successMessage?: string | ((result: T) => string)
  errorPrefix?: string
  confirmMessage?: string
  retryable?: boolean
  onSuccess?: (result: T) => void | Promise<void>
}

export function useKanmonAction(alert?: KanmonAlertController) {
  const isLoading = ref(false)

  async function run<T>(
    fn: () => Promise<T>,
    options: KanmonActionOptions<T> = {}
  ): Promise<T | undefined> {
    if (options.confirmMessage && typeof window !== 'undefined' && !window.confirm(options.confirmMessage)) {
      return undefined
    }

    isLoading.value = true
    try {
      const result = await fn()
      if (options.successMessage && alert) {
        const msg = typeof options.successMessage === 'function' ? options.successMessage(result) : options.successMessage
        alert.success(msg)
      }
      if (options.onSuccess) {
        await options.onSuccess(result)
      }
      return result
    } catch (err: unknown) {
      const detail = err instanceof Error ? err.message : String(err)
      const message = options.errorPrefix ? `${options.errorPrefix}: ${detail}` : detail
      if (alert) {
        alert.error(message, options.retryable)
      }
      return undefined
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    run
  }
}
