import { getRoleFromToken } from '~/utils/jwt'

export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie('auth_token')
  const userRole = token.value ? getRoleFromToken(token.value) : null

  const isAuthPage = to.path.startsWith('/auth')

  if (!token.value && !isAuthPage) {
    return navigateTo('/auth/login')
  }

  if (token.value && isAuthPage) {
    return navigateTo(roleHome(userRole))
  }

  if (token.value) {
    if (to.path.startsWith('/admin') && userRole !== 'ADMIN') {
      return navigateTo(roleHome(userRole))
    }
    if (to.path.startsWith('/agent') && userRole !== 'AGENT') {
      return navigateTo(roleHome(userRole))
    }
  }
})

function roleHome(role: string | null): string {
  if (role === 'ADMIN') return '/admin'
  if (role === 'AGENT') return '/agent'
  return '/'
}
