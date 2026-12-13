import { onUnmounted, ref } from 'vue'

export function useClipboard(resetDelayMs = 2000) {
  const copied = ref(false)
  let timer: ReturnType<typeof setTimeout> | null = null

  function clearTimer() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  async function copy(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text)
      copied.value = true
      clearTimer()
      if (resetDelayMs > 0) {
        timer = setTimeout(() => {
          copied.value = false
          timer = null
        }, resetDelayMs)
      }
      return true
    } catch {
      return false
    }
  }

  onUnmounted(clearTimer)

  return {
    copied,
    copy
  }
}
