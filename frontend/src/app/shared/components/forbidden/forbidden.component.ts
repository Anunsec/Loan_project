import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div class="text-center">
        <h1 class="display-1 fw-bold text-danger">403</h1>
        <p class="fs-4 fw-semibold">Access Denied</p>
        <p class="text-muted">You don't have permission to access this page.</p>
        <a routerLink="/dashboard" class="btn btn-primary">Go to Dashboard</a>
      </div>
    </div>
  `
})
export class ForbiddenComponent {}
