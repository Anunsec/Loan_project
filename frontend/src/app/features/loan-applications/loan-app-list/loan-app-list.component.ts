import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { LoanApplicationService } from '../../../core/services/loan-application.service';
import { LoanApplicationResponse } from '../../../core/models/customer.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-loan-app-list',
  standalone: true,
  imports: [RouterLink, PaginationComponent, EmptyStateComponent, DecimalPipe],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Loan Applications</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Application</a>
      </div>
      <div class="card shadow-sm border-0">
        <div class="card-body p-0">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-dark">
                <tr><th>#</th><th>Customer</th><th>Product</th><th>Amount</th><th>Tenure</th><th>Status</th><th>Date</th><th>Actions</th></tr>
              </thead>
              <tbody>
                @for (a of items(); track a.applicationId) {
                  <tr>
                    <td>{{ a.applicationId }}</td>
                    <td>{{ a.customerId }}</td>
                    <td>{{ a.productId }}</td>
                    <td class="fw-semibold">₹{{ a.requestedAmount | number }}</td>
                    <td>{{ a.tenureMonths }} mo</td>
                    <td><span class="badge" [class.bg-secondary]="a.status==='DRAFT'" [class.bg-primary]="a.status==='SUBMITTED'" [class.bg-info]="a.status==='UNDER_REVIEW'" [class.bg-success]="a.status==='APPROVED'" [class.bg-danger]="a.status==='REJECTED'">{{ a.status }}</span></td>
                    <td class="small text-muted">{{ a.applicationDate }}</td>
                    <td>
                      <div class="btn-group btn-group-sm">
                        <a class="btn btn-outline-info" [routerLink]="['/loan-applications', a.applicationId]"><i class="bi bi-eye"></i></a>
                        <a class="btn btn-outline-warning" [routerLink]="['/loan-applications/edit', a.applicationId]"><i class="bi bi-pencil"></i></a>
                      </div>
                    </td>
                  </tr>
                } @empty { <tr><td colspan="8"><app-empty-state /></td></tr> }
              </tbody>
            </table>
          </div>
        </div>
        @if (totalPages() > 1) {
          <div class="card-footer d-flex justify-content-end">
            <app-pagination [currentPage]="currentPage()" [totalPages]="totalPages()" (pageChange)="loadPage($event)" />
          </div>
        }
      </div>
    </div>
  `
})
export class LoanAppListComponent implements OnInit {
  private readonly svc = inject(LoanApplicationService);
  readonly items = signal<LoanApplicationResponse[]>([]);
  readonly currentPage = signal(0);
  readonly totalPages = signal(0);
  ngOnInit(): void { this.loadPage(0); }
  loadPage(page: number): void {
    this.svc.list(page, 10).subscribe(res => {
      this.items.set(res.data.content);
      this.currentPage.set(res.data.number);
      this.totalPages.set(res.data.totalPages);
    });
  }
}
