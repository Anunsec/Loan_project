import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthApiService } from '../../../core/services/auth-api.service';
import { ToastService } from '../../../shared/services/toast.service';
import { UserRole } from '../../../core/models/auth.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div class="card shadow border-0" style="width: 500px; border-radius: 1rem;">
        <div class="card-body p-5">
          <div class="text-center mb-4">
            <i class="bi bi-bank2 display-4 text-primary"></i>
            <h1 class="h4 fw-bold mt-2">Create Account</h1>
            <p class="text-muted small">Register for LoanSys360</p>
          </div>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="form-floating mb-3">
              <input formControlName="name" type="text" class="form-control" id="name" placeholder="Name"
                     [class.is-invalid]="form.controls.name.touched && form.controls.name.invalid">
              <label for="name">Full Name</label>
            </div>
            <div class="form-floating mb-3">
              <input formControlName="email" type="email" class="form-control" id="email" placeholder="Email"
                     [class.is-invalid]="form.controls.email.touched && form.controls.email.invalid">
              <label for="email">Email Address</label>
            </div>
            <div class="form-floating mb-3">
              <input formControlName="password" type="password" class="form-control" id="password" placeholder="Password"
                     [class.is-invalid]="form.controls.password.touched && form.controls.password.invalid">
              <label for="password">Password</label>
            </div>
            <div class="form-floating mb-3">
              <input formControlName="phone" type="tel" class="form-control" id="phone" placeholder="Phone"
                     [class.is-invalid]="form.controls.phone.touched && form.controls.phone.invalid">
              <label for="phone">Phone (10 digits)</label>
            </div>
            <div class="form-floating mb-4">
              <select formControlName="role" class="form-select" id="role">
                @for (r of roles; track r) {
                  <option [value]="r">{{ r }}</option>
                }
              </select>
              <label for="role">Role</label>
            </div>
            <button type="submit" class="btn btn-primary w-100 py-2 fw-semibold" [disabled]="form.invalid || loading()">
              @if (loading()) { <span class="spinner-border spinner-border-sm me-2"></span> }
              Register
            </button>
          </form>
          <div class="text-center mt-3">
            <small class="text-muted">Already have an account? <a routerLink="/auth/login" class="text-primary">Sign In</a></small>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authApi = inject(AuthApiService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly loading = signal(false);
  readonly roles = Object.values(UserRole);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    phone: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
    role: [UserRole.CUSTOMER as UserRole, Validators.required]
  });

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.authApi.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.toast.success('Registration successful! Please login.');
        this.router.navigate(['/auth/login']);
      },
      error: () => this.loading.set(false)
    });
  }
}
