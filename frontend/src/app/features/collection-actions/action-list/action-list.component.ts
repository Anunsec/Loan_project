import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CollectionActionService } from '../../../core/services/collection-action.service';
import { CollectionActionResponse } from '../../../core/models/collections.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-action-list', standalone: true, imports: [RouterLink, PaginationComponent, EmptyStateComponent],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Collection Actions</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Action</a>
      </div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Account</th><th>Type</th><th>Notes</th><th>Performed By</th><th>Date</th></tr></thead>
          <tbody>
            @for (a of items(); track a.actionId) {
              <tr><td>{{ a.actionId }}</td><td>{{ a.loanAccountId }}</td>
              <td><span class="badge" [class.bg-primary]="a.actionType==='CALL'" [class.bg-success]="a.actionType==='VISIT'" [class.bg-info]="a.actionType==='EMAIL'">{{ a.actionType }}</span></td>
              <td class="small">{{ a.notes }}</td><td>{{ a.performedBy }}</td><td class="small text-muted">{{ a.actionDate }}</td></tr>
            } @empty { <tr><td colspan="6"><app-empty-state /></td></tr> }
          </tbody>
        </table>
      </div></div>
      @if (totalPages() > 1) { <div class="card-footer d-flex justify-content-end"><app-pagination [currentPage]="currentPage()" [totalPages]="totalPages()" (pageChange)="loadPage($event)" /></div> }
      </div>
    </div>
  `
})
export class ActionListComponent implements OnInit {
  private readonly svc = inject(CollectionActionService);
  readonly items = signal<CollectionActionResponse[]>([]); readonly currentPage = signal(0); readonly totalPages = signal(0);
  ngOnInit(): void { this.loadPage(0); }
  loadPage(page: number): void { this.svc.getAll(page, 10).subscribe(r => { this.items.set(r.data.content); this.currentPage.set(r.data.number); this.totalPages.set(r.data.totalPages); }); }
}
