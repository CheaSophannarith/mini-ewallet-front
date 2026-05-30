import type { LoginRequest, AuthResponse } from '~/types/auth'
import { http } from './http'

export const authService = {
  login: (payload: LoginRequest) =>
    http<AuthResponse>('/api/v1/auth/login', { method: 'POST', body: payload }),
}
