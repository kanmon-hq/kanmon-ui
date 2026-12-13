import type { KanmonAlertVariant } from './components/KanmonAlert.vue'

export type KanmonAccent = 'indigo' | 'purple' | 'cyan' | 'emerald' | 'amber' | 'rose'
export type KanmonBrandAccent = 'indigo' | 'purple' | 'cyan'

export interface KanmonTenantOption {
  id: string
  name: string
  status?: string
  plan_id?: string
}

export interface KanmonHealthStatus {
  status: string
  service?: string
  database?: string
  [key: string]: unknown
}

export interface KanmonConnectionTestResult {
  ok: boolean
  message: string
  latencyMs?: number
  service?: string
}

export interface KanmonAlertState {
  message: string
  variant: KanmonAlertVariant
  retryable?: boolean
}
