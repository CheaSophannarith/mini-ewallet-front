import { $fetch } from 'ofetch'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'

function getToken(): string | null {
  if (!import.meta.client) return null
  return document.cookie
    .split('; ')
    .find(row => row.startsWith('auth_token='))
    ?.split('=')[1] ?? null
}

export const http = $fetch.create({
  baseURL: BASE_URL,
  onRequest({ options }) {
    const token = getToken()
    if (token) {
      const headers = new Headers(options.headers as HeadersInit | undefined)
      headers.set('Authorization', `Bearer ${token}`)
      options.headers = headers
    }
  },
})
