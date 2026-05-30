import { authService } from '~/services/auth.service'
import type { LoginRequest } from '~/types/auth'
import { getRoleFromToken } from '~/utils/jwt'

export function useAuth() {
  const token = useCookie('auth_token', { maxAge: 60 * 30 })

  const loading = ref(false)
  const error = ref<string | null>(null)

  async function login(payload: LoginRequest) {
    loading.value = true
    error.value = null
    try {
      const response = await authService.login(payload)
      token.value = response.token
      const role = getRoleFromToken(response.token)
      await navigateTo(roleRedirect(role))
    }
    catch (e: unknown) {
      type ErrorWithData = { data?: { message?: string } }
      if (e instanceof Error) {
        error.value = e.message
      }
      else if (typeof e === 'object' && e !== null && 'data' in e) {
        error.value = (e as ErrorWithData).data?.message ?? 'Login failed. Check your credentials.'
      }
      else {
        error.value = 'Login failed. Check your credentials.'
      }
    }
    finally {
      loading.value = false
    }
  }

  function logout() {
    token.value = null
    navigateTo('/auth/login')
  }

  return { token, loading, error, login, logout }
}

function roleRedirect(role: string | null): string {
  if (role === 'ADMIN') return '/admin'
  if (role === 'AGENT') return '/agent'
  return '/'
}
