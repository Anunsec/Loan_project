import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  template: `
    <div class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index: 9998;">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast show align-items-center border-0"
             [class.text-bg-success]="toast.type === 'success'"
             [class.text-bg-danger]="toast.type === 'error'"
             [class.text-bg-warning]="toast.type === 'warning'"
             [class.text-bg-info]="toast.type === 'info'"
             role="alert">
          <div class="d-flex">
            <div class="toast-body">
              @switch (toast.type) {
                @case ('success') { <i class="bi bi-check-circle-fill me-2"></i> }
                @case ('error') { <i class="bi bi-x-circle-fill me-2"></i> }
                @case ('warning') { <i class="bi bi-exclamation-triangle-fill me-2"></i> }
                @case ('info') { <i class="bi bi-info-circle-fill me-2"></i> }
              }
              {{ toast.message }}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto"
                    (click)="toastService.remove(toast.id)"></button>
          </div>
        </div>
      }
    </div>
  `
})
export class ToastContainerComponent {
  readonly toastService = inject(ToastService);
}
