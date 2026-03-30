import { Component, input, output, computed } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  template: `
    <nav>
      <ul class="pagination pagination-sm mb-0">
        <li class="page-item" [class.disabled]="currentPage() === 0">
          <button class="page-link" (click)="goTo(currentPage() - 1)">&laquo; Previous</button>
        </li>
        @for (p of pages(); track p) {
          <li class="page-item" [class.active]="p === currentPage()">
            <button class="page-link" (click)="goTo(p)">{{ p + 1 }}</button>
          </li>
        }
        <li class="page-item" [class.disabled]="currentPage() === totalPages() - 1">
          <button class="page-link" (click)="goTo(currentPage() + 1)">Next &raquo;</button>
        </li>
      </ul>
    </nav>
  `
})
export class PaginationComponent {
  readonly currentPage = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly pageChange = output<number>();

  readonly pages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const range: number[] = [];
    const start = Math.max(0, current - 2);
    const end = Math.min(total, start + 5);
    for (let i = start; i < end; i++) {
      range.push(i);
    }
    return range;
  });

  goTo(page: number): void {
    if (page >= 0 && page < this.totalPages()) {
      this.pageChange.emit(page);
    }
  }
}
