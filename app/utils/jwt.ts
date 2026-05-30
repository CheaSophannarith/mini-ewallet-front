import { jwtDecode } from 'jwt-decode'

interface JwtPayload {
  sub: string
  userId: number
  email: string
  name: string
  role: string
  iat: number
  exp: number
}

export function getRoleFromToken(token: string): string | null {
  try {
    const payload = jwtDecode<JwtPayload>(token)
    return payload.role ?? null
  }
  catch {
    return null
  }
}
