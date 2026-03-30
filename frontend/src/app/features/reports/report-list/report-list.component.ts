import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReportService } from '../../../core/services/report.service';
import { PortfolioReportResponse } from '../../../core/models/report.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-report-list', standalone: true, imports: [RouterLink, PaginationComponent, EmptyStateComponent],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Reports</h2>
        <a class="btn btn-primary" routerLink="generate"><i class="bi bi-plus-lg me-1"></i> Generate Report</a>
      </div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Scope</th><th>Generated</th><th>Actions</th></tr></thead>
          <tbody>
            @for (r of items(); track r.reportId) {
              <tr><td>{{ r.reportId }}</td><td class="fw-semibold">{{ r.scope }}</td><td class="small text-muted">{{ r.generatedDate }}</td>
              <td><a class="btn btn-outline-info btn-sm" [routerLink]="['/reports', r.reportId]"><i class="bi bi-eye"></i></a></td></tr>
            } @empty { <tr><td colspan="4"><app-empty-state /></td></tr> }
          </tbody>
        </table>
      </div></div>
      @if (totalPages() > 1) { <div class="card-footer d-flex justify-content-end"><app-pagination [currentPage]="currentPage()" [totalPages]="totalPages()" (pageChange)="loadPage($event)" /></div> }
      </div>
    </div>
  `
})
export class ReportListComponent implements OnInit {
  private readonly svc = inject(ReportService);
  readonly items = signal<PortfolioReportResponse[]>([]); readonly currentPage = signal(0); readonly totalPages = signal(0);
  ngOnInit(): void { this.loadPage(0); }
  loadPage(page: number): void { this.svc.getAll(page, 10).subscribe(r => { this.items.set(r.data.content); this.currentPage.set(r.data.number); this.totalPages.set(r.data.totalPages); }); }
}
