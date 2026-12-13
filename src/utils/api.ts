import type { KanmonHealthStatus } from '../types'

export class KanmonApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly statusText: string,
    public readonly body?: unknown
  ) {
    super(message)
    this.name = 'KanmonApiError'
  }
}

export interface KanmonApiClientOptions {
  baseUrl?: string
  apiPrefix?: string
  adminToken?: string
  adminHeaderName?: 'X-Admin-Secret' | 'X-Admin-API-Key' | string
  defaultHeaders?: Record<string, string | undefined>
  timeoutMs?: number
}

export interface KanmonRequestOptions extends RequestInit {
  tenantId?: string
  serviceId?: string
  userId?: string
  bearerToken?: string
  timeoutMs?: number
  skipPrefix?: boolean
}

function normalizeBaseUrl(url: string): string {
  return url.replace(/\/+$/, '')
}

function normalizePrefix(prefix: string): string {
  const trimmed = prefix.trim()
  if (!trimmed || trimmed === '/') return ''
  const withLead = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return withLead.replace(/\/+$/, '')
}

function extractErrorMessage(body: unknown, status: number, statusText: string): string {
  const fallback = `API Error: ${status} ${statusText}`.trim()
  if (!body || typeof body !== 'object') return fallback
  const data = body as Record<string, unknown>
  let msg =
    (typeof data.message === 'string' && data.message) ||
    (typeof data.error === 'string' && data.error) ||
    (typeof data.detail === 'string' && data.detail) ||
    fallback

  if (Array.isArray(data.errors) && data.errors.length > 0) {
    const details = data.errors
      .map((e) => {
        if (typeof e === 'string') return e
        if (e && typeof e === 'object') {
          const item = e as Record<string, unknown>
          return [item.field, item.message].filter(Boolean).join(': ') || JSON.stringify(e)
        }
        return String(e)
      })
      .join(', ')
    if (details) {
      msg = `${msg} (${details})`
    }
  }
  return msg
}

export function createApiClient(options: KanmonApiClientOptions = {}) {
  let baseUrl = normalizeBaseUrl(options.baseUrl ?? '')
  let apiPrefix = normalizePrefix(options.apiPrefix ?? '')
  let adminToken = options.adminToken ?? ''
  const adminHeaderName = options.adminHeaderName ?? 'X-Admin-Secret'
  const defaultHeaders: Record<string, string | undefined> = { ...(options.defaultHeaders ?? {}) }
  const defaultTimeoutMs = options.timeoutMs ?? 15000

  function getBaseUrl(): string {
    return baseUrl
  }

  function setBaseUrl(url: string): void {
    baseUrl = normalizeBaseUrl(url)
  }

  function getApiPrefix(): string {
    return apiPrefix
  }

  function setApiPrefix(prefix: string): void {
    apiPrefix = normalizePrefix(prefix)
  }

  function setAdminToken(token?: string): void {
    adminToken = token ?? ''
  }

  function setDefaultHeader(name: string, value?: string): void {
    defaultHeaders[name] = value
  }

  async function request<T>(path: string, opts: KanmonRequestOptions = {}): Promise<T> {
    const {
      tenantId,
      serviceId,
      userId,
      bearerToken,
      timeoutMs = defaultTimeoutMs,
      skipPrefix = false,
      headers: customHeaders,
      signal: externalSignal,
      ...rest
    } = opts

    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    }

    for (const [k, v] of Object.entries(defaultHeaders)) {
      if (v) headers[k] = v
    }

    if (bearerToken) {
      headers['Authorization'] = `Bearer ${bearerToken}`
    } else if (adminToken) {
      headers['Authorization'] = `Bearer ${adminToken}`
      if (adminHeaderName) {
        headers[adminHeaderName] = adminToken
      }
    }

    if (tenantId) headers['X-Tenant-ID'] = tenantId
    if (serviceId) headers['X-Service-ID'] = serviceId
    if (userId) headers['X-User-ID'] = userId

    if (customHeaders) {
      if (customHeaders instanceof Headers) {
        customHeaders.forEach((v, k) => {
          headers[k] = v
        })
      } else if (Array.isArray(customHeaders)) {
        for (const [k, v] of customHeaders) {
          headers[k] = v
        }
      } else {
        Object.assign(headers, customHeaders)
      }
    }

    const prefix = skipPrefix ? '' : apiPrefix
    const url = `${baseUrl}${prefix}${path}`

    const controller = !externalSignal && timeoutMs > 0 ? new AbortController() : undefined
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : undefined

    try {
      const response = await fetch(url, {
        ...rest,
        headers,
        signal: externalSignal ?? controller?.signal
      })

      if (!response.ok) {
        let parsedBody: unknown
        try {
          parsedBody = await response.json()
        } catch {
          // ignore non-JSON body
        }
        const message = extractErrorMessage(parsedBody, response.status, response.statusText)
        throw new KanmonApiError(message, response.status, response.statusText, parsedBody)
      }

      if (response.status === 204) {
        return {} as T
      }

      return (await response.json()) as T
    } finally {
      if (timer) clearTimeout(timer)
    }
  }

  async function requestWithFallback<T>(paths: string[], opts: KanmonRequestOptions = {}): Promise<T> {
    let lastError: unknown
    for (const path of paths) {
      try {
        return await request<T>(path, opts)
      } catch (err) {
        lastError = err
      }
    }
    throw lastError ?? new Error('All fallback requests failed')
  }

  async function checkHealth<T = KanmonHealthStatus>(paths = ['/livez']): Promise<T> {
    return requestWithFallback<T>(paths, { method: 'GET', skipPrefix: true })
  }

  return {
    getBaseUrl,
    setBaseUrl,
    getApiPrefix,
    setApiPrefix,
    setAdminToken,
    setDefaultHeader,
    request,
    requestWithFallback,
    checkHealth
  }
}

export async function fetchAcrossTenants<T>(
  tenantIds: string[],
  fetcher: (tenantId: string) => Promise<T[]>,
  getId: (item: T) => string,
  fallbackTenantIds?: string[]
): Promise<T[]> {
  const ids = tenantIds.length > 0 ? tenantIds : (fallbackTenantIds ?? [])
  if (ids.length === 0) return []

  const results = await Promise.allSettled(ids.map((id) => fetcher(id)))
  const seen = new Set<string>()
  const merged: T[] = []

  for (const res of results) {
    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
      for (const item of res.value) {
        const key = getId(item)
        if (!seen.has(key)) {
          seen.add(key)
          merged.push(item)
        }
      }
    }
  }
  return merged
}
