import { Component, inject } from '@angular/core';
import { LoadingService } from '../../../core/auth/services/loading.service';

@Component({
  selector: 'app-spinner',
  standalone: true,
  template: `
    @if (loading.loading()) {
      <div class="spinner-overlay">
        <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
    }
  `,
  styles: [`
    .spinner-overlay {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background: rgba(255,255,255,0.75);
      z-index: 9999;
    }
  `]
})
export class SpinnerComponent {
  readonly loading = inject(LoadingService);
}
