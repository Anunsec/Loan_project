import { Injectable, signal, computed } from '@angular/core';
import { LoginResponse } from '../../models/auth.model';

const TOKEN_KEY = 'loansys360_token';
const USER_KEY = 'loansys360_user';

@Injectable({ providedIn: 'root' })
export class TokenService {

  private readonly _token = signal<string | null>(this.getStoredToken());
  private readonly _user = signal<LoginResponse | null>(this.getStoredUser());

  readonly token = this._token.asReadonly();
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => !!this._token());
  readonly userName = computed(() => this._user()?.name ?? '');
  readonly userRole = computed(() => this._user()?.role ?? '');
  readonly userId = computed(() => this._user()?.userId ?? 0);

  saveAuth(response: LoginResponse): void {
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response));
    this._token.set(response.token);
    this._user.set(response);
  }

  getToken(): string | null {
    return this._token();
  }

  clearAuth(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._token.set(null);
    this._user.set(null);
  }

  private getStoredToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private getStoredUser(): LoginResponse | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw) as LoginResponse; }
    catch { return null; }
  }
}
