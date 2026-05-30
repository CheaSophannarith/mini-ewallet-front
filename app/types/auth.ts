export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  message: string
  status: number
  timestamp: string
}
