import { Component, inject } from '@angular/core';
import { ConfirmModalService } from '../../services/confirm-modal.service';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  template: `
    @if (modalService.visible()) {
      <div class="modal-backdrop fade show"></div>
      <div class="modal fade show d-block" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title fw-semibold">Confirm Action</h5>
              <button type="button" class="btn-close" (click)="modalService.decline()"></button>
            </div>
            <div class="modal-body">
              <p class="mb-0">{{ modalService.message() }}</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="modalService.decline()">Cancel</button>
              <button type="button" class="btn btn-danger" (click)="modalService.accept()">
                <i class="bi bi-trash me-1"></i> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`.modal-backdrop { z-index: 1050; } .modal { z-index: 1055; }`]
})
export class ConfirmModalComponent {
  readonly modalService = inject(ConfirmModalService);
}
