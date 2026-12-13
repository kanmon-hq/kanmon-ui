import { computed, reactive, ref, watch } from 'vue'
import type { KanmonConnectionTestResult } from '../types'
import { readKanmonStorage, removeKanmonStorage, writeKanmonStorage } from '../utils/config'

export interface KanmonConnectionFieldConfig {
  storageKey: string
  prop: () => string | undefined
  defaultValue?: string
}

export interface UseKanmonConnectionOptions<K extends string> {
  storagePrefix: string
  fields: Record<K, KanmonConnectionFieldConfig>
  onApply?: (values: Record<K, string>) => void | Promise<void>
  onTest?: (values: Record<K, string>) => Promise<KanmonConnectionTestResult>
}

export function useKanmonConnection<K extends string>(options: UseKanmonConnectionOptions<K>) {
  const fieldKeys = Object.keys(options.fields) as K[]

  function storageKeyOf(key: K): string {
    return `${options.storagePrefix}${options.fields[key].storageKey}`
  }

  function resolveFallback(key: K): string {
    const cfg = options.fields[key]
    return cfg.prop() || cfg.defaultValue || ''
  }

  function resolveInitial(key: K): string {
    const saved = readKanmonStorage(storageKeyOf(key))
    return saved !== null ? saved : resolveFallback(key)
  }

  const initialValues = {} as Record<K, string>
  const initialForm = {} as Record<K, string>
  for (const key of fieldKeys) {
    const v = resolveInitial(key)
    initialValues[key] = v
    initialForm[key] = v
  }

  const values = reactive(initialValues) as Record<K, string>
  const form = ref<Record<string, string>>({ ...initialForm })
  const showModal = ref(false)
  const isTesting = ref(false)
  const testResult = ref<KanmonConnectionTestResult | null>(null)
  const storageVersion = ref(0)

  const isCustomized = computed(() => {
    void storageVersion.value
    return fieldKeys.some((key) => readKanmonStorage(storageKeyOf(key)) !== null)
  })

  for (const key of fieldKeys) {
    watch(
      () => options.fields[key].prop(),
      (newVal) => {
        if (readKanmonStorage(storageKeyOf(key)) === null && newVal !== undefined) {
          values[key] = newVal || options.fields[key].defaultValue || ''
          void options.onApply?.({ ...values })
        }
      }
    )
  }

  function openModal() {
    const next: Record<string, string> = {}
    for (const key of fieldKeys) {
      next[key] = values[key]
    }
    form.value = next
    testResult.value = null
    showModal.value = true
  }

  function closeModal() {
    showModal.value = false
  }

  async function runTest() {
    if (!options.onTest) return
    isTesting.value = true
    testResult.value = null
    const started = performance.now()
    try {
      const payload = {} as Record<K, string>
      for (const key of fieldKeys) {
        payload[key] = (form.value[key] ?? '').trim()
      }
      const res = await options.onTest(payload)
      testResult.value = {
        ...res,
        latencyMs: res.latencyMs ?? Math.round(performance.now() - started)
      }
    } catch (err: unknown) {
      testResult.value = {
        ok: false,
        message: err instanceof Error ? err.message : '接続に失敗しました',
        latencyMs: Math.round(performance.now() - started)
      }
    } finally {
      isTesting.value = false
    }
  }

  async function save() {
    for (const key of fieldKeys) {
      const nextVal = (form.value[key] ?? '').trim()
      values[key] = nextVal
      if (nextVal) {
        writeKanmonStorage(storageKeyOf(key), nextVal)
      } else {
        removeKanmonStorage(storageKeyOf(key))
      }
    }
    storageVersion.value++
    showModal.value = false
    await options.onApply?.({ ...values })
  }

  async function reset() {
    const nextForm: Record<string, string> = {}
    for (const key of fieldKeys) {
      removeKanmonStorage(storageKeyOf(key))
      const fallback = resolveFallback(key)
      values[key] = fallback
      nextForm[key] = fallback
    }
    form.value = nextForm
    testResult.value = null
    storageVersion.value++
    await options.onApply?.({ ...values })
  }

  return {
    values,
    form,
    isCustomized,
    showModal,
    isTesting,
    testResult,
    openModal,
    closeModal,
    runTest,
    save,
    reset
  }
}
