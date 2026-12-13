import type { KanmonTenantOption } from '../types'

export function readKanmonStorage(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
  } catch {
    return null
  }
}

export function writeKanmonStorage(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value)
    }
  } catch {
    // ignore storage errors in restricted environments
  }
}

export function removeKanmonStorage(key: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(key)
    }
  } catch {
    // ignore storage errors in restricted environments
  }
}

export function resolveKanmonWindowConfig<T extends Record<string, string | undefined>>(
  windowKey: string,
  envValues: T
): { [K in keyof T]: string } {
  const winConfig: Record<string, string | undefined> =
    typeof window !== 'undefined'
      ? ((window as unknown as Record<string, Record<string, string | undefined> | undefined>)[windowKey] ?? {})
      : {}

  const result = {} as { [K in keyof T]: string }
  for (const key of Object.keys(envValues) as Array<keyof T>) {
    result[key] = envValues[key] ?? winConfig[key as string] ?? ''
  }
  return result
}

export function parseTenantsJson(
  input?: string | KanmonTenantOption[] | null,
  fallbackJson?: string
): KanmonTenantOption[] {
  if (Array.isArray(input)) {
    return input
  }
  const raw = (typeof input === 'string' && input.trim()) || fallbackJson
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
