export function formatDateTime(iso?: string | null, fallback = '-'): string {
  if (!iso) return fallback
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

export function formatUnixTimestamp(sec?: number | null, fallback = '無期限'): string {
  if (!sec) return fallback
  return new Date(sec * 1000).toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function isUnixExpired(sec?: number | null): boolean {
  if (!sec) return false
  return sec * 1000 < Date.now()
}

export function formatUsd(amount: number, digits = 4): string {
  return `$${amount.toFixed(digits)}`
}

export function formatNumber(value?: number | null, unlimitedLabel?: string): string {
  if (value === undefined || value === null || (unlimitedLabel !== undefined && value <= 0)) {
    return unlimitedLabel ?? '-'
  }
  return value.toLocaleString()
}
