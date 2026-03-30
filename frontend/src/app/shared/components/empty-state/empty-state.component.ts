import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="text-center py-5 text-muted">
      <i class="bi bi-inbox display-4 d-block mb-3"></i>
      <p class="fw-semibold mb-1">{{ title() }}</p>
      <small>{{ subtitle() }}</small>
    </div>
  `
})
export class EmptyStateComponent {
  readonly title = input('No records found');
  readonly subtitle = input('Try adjusting your search or add a new entry.');
}
