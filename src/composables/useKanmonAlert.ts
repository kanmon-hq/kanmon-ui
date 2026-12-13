import { onUnmounted, ref } from 'vue'
import type { KanmonAlertVariant } from '../components/KanmonAlert.vue'
import type { KanmonAlertState } from '../types'

export interface UseKanmonAlertOptions {
  autoDismissMs?: number
}

export function useKanmonAlert(options: UseKanmonAlertOptions = {}) {
  const autoDismissMs = options.autoDismissMs ?? 5000
  const alert = ref<KanmonAlertState | null>(null)
  let timer: ReturnType<typeof setTimeout> | null = null

  function clearTimer() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  function clear() {
    clearTimer()
    alert.value = null
  }

  function show(message: string, variant: KanmonAlertVariant = 'info', opts?: { retryable?: boolean; autoDismiss?: boolean }) {
    clearTimer()
    alert.value = { message, variant, retryable: opts?.retryable }
    const shouldAutoDismiss = opts?.autoDismiss ?? variant === 'success'
    if (shouldAutoDismiss && autoDismissMs > 0) {
      timer = setTimeout(() => {
        alert.value = null
        timer = null
      }, autoDismissMs)
    }
  }

  function success(message: string) {
    show(message, 'success', { autoDismiss: true })
  }

  function error(message: string, retryable = false) {
    show(message, 'error', { retryable, autoDismiss: false })
  }

  function warning(message: string) {
    show(message, 'warning', { autoDismiss: false })
  }

  function info(message: string) {
    show(message, 'info', { autoDismiss: false })
  }

  onUnmounted(clearTimer)

  return {
    alert,
    show,
    success,
    error,
    warning,
    info,
    clear
  }
}
