import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthApiService } from '../../../core/services/auth-api.service';
import { TokenService } from '../../../core/auth/services/token.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div class="card shadow border-0" style="width: 440px; border-radius: 1rem;">
        <div class="card-body p-5">
          <div class="text-center mb-4">
            <i class="bi bi-bank2 display-4 text-primary"></i>
            <h1 class="h4 fw-bold mt-2">LoanSys360</h1>
            <p class="text-muted small">Sign in to your account</p>
          </div>
          @if (errorMsg()) {
            <div class="alert alert-danger py-2 small">{{ errorMsg() }}</div>
          }
          <form [formGroup]="form" (ngSubmit)="onLogin()">
            <div class="form-floating mb-3">
              <input formControlName="email" type="email" class="form-control" id="email" placeholder="Email"
                     [class.is-invalid]="form.controls.email.touched && form.controls.email.invalid">
              <label for="email">Email Address</label>
              @if (form.controls.email.touched && form.controls.email.invalid) {
                <div class="invalid-feedback">Valid email is required</div>
              }
            </div>
            <div class="form-floating mb-4">
              <input formControlName="password" type="password" class="form-control" id="password" placeholder="Password"
                     [class.is-invalid]="form.controls.password.touched && form.controls.password.invalid">
              <label for="password">Password</label>
              @if (form.controls.password.touched && form.controls.password.invalid) {
                <div class="invalid-feedback">Password is required</div>
              }
            </div>
            <button type="submit" class="btn btn-primary w-100 py-2 fw-semibold" [disabled]="form.invalid || loading()">
              @if (loading()) {
                <span class="spinner-border spinner-border-sm me-2"></span>
              }
              Sign In
            </button>
          </form>
          <div class="text-center mt-3">
            <small class="text-muted">Don't have an account? <a routerLink="/auth/register" class="text-primary">Register</a></small>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authApi = inject(AuthApiService);
  private readonly tokenService = inject(TokenService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly loading = signal(false);
  readonly errorMsg = signal('');

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  onLogin(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.errorMsg.set('');
    this.authApi.login(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.tokenService.saveAuth(res.data);
        this.toast.success('Welcome back!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.message || 'Invalid credentials');
      }
    });
  }
}
