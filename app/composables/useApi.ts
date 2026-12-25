export interface ApiEnvelope<T> {
  success: boolean
  data: T
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export const useApi = () => {
  const config = useRuntimeConfig()
  const base = String(config.public.apiBase)

  const get = async <T>(path: string, query?: Record<string, string | number | boolean>) => {
    const params = new URLSearchParams()
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (value !== '' && value !== undefined) params.set(key, String(value))
      })
    }
    const suffix = params.size ? `?${params}` : ''
    return await $fetch<ApiEnvelope<T>>(`${base}${path}${suffix}`)
  }

  return { get }
}
