import { Component, output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  template: `
    <div class="text-center py-5 text-danger">
      <i class="bi bi-exclamation-triangle display-4 d-block mb-3"></i>
      <p class="fw-semibold mb-2">Something went wrong</p>
      <button class="btn btn-outline-danger btn-sm" (click)="retry.emit()">
        <i class="bi bi-arrow-clockwise me-1"></i> Retry
      </button>
    </div>
  `
})
export class ErrorStateComponent {
  readonly retry = output<void>();
}
