export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: 'ADMIN' | 'DOCTOR';
}

export interface AuthResponse {
  token: string;
  email?: string;
  role?: string;
}