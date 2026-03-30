import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div class="text-center">
        <h1 class="display-1 fw-bold text-muted">404</h1>
        <p class="fs-4 fw-semibold">Page Not Found</p>
        <p class="text-muted">The page you're looking for doesn't exist.</p>
        <a routerLink="/dashboard" class="btn btn-primary">Go to Dashboard</a>
      </div>
    </div>
  `
})
export class NotFoundComponent {}
