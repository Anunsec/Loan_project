// ── Auth Enums ──
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  OFFICER = 'OFFICER',
  UNDERWRITER = 'UNDERWRITER',
  OPERATIONS = 'OPERATIONS',
  COLLECTIONS = 'COLLECTIONS',
  ADMIN = 'ADMIN'
}

// ── Auth DTOs ──
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  userId: number;
  name: string;
  role: string;
  expiresIn: number;
}

export interface UserRequest {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone: string;
}

export interface UserResponse {
  userId: number;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  isActive: boolean;
  createdAt: string;
}

export interface AuditLog {
  auditId: number;
  userId: number;
  action: string;
  resource: string;
  timestamp: string;
  metadata: string;
}
