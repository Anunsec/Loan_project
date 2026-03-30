import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CustomerService } from '../../../core/services/customer.service';
import { CustomerResponse } from '../../../core/models/customer.model';
import { ApiResponse, Page } from '../../../core/models/api-response.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [RouterLink, PaginationComponent, EmptyStateComponent, DatePipe],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Customers</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> Add Customer</a>
      </div>
      <div class="card shadow-sm border-0">
        <div class="card-body p-0">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-dark">
                <tr>
                  <th>#</th><th>Name</th><th>Segment</th><th>KYC Status</th><th>Status</th><th>Created</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (c of items(); track c.customerId) {
                  <tr>
                    <td>{{ c.customerId }}</td>
                    <td class="fw-semibold">{{ c.name }}</td>
                    <td><span class="badge bg-info">{{ c.segment }}</span></td>
                    <td>
                      <span class="badge" [class.bg-success]="c.kycStatus === 'VERIFIED'" [class.bg-warning]="c.kycStatus === 'PENDING'" [class.bg-danger]="c.kycStatus === 'REJECTED'">{{ c.kycStatus }}</span>
                    </td>
                    <td><span class="badge" [class.bg-success]="c.status === 'ACTIVE'" [class.bg-secondary]="c.status === 'INACTIVE'">{{ c.status }}</span></td>
                    <td class="small text-muted">{{ c.createdAt | date:'mediumDate' }}</td>
                    <td>
                      <div class="btn-group btn-group-sm">
                        <a class="btn btn-outline-info" [routerLink]="['/customers', c.customerId]"><i class="bi bi-eye"></i></a>
                        <a class="btn btn-outline-warning" [routerLink]="['/customers/edit', c.customerId]"><i class="bi bi-pencil"></i></a>
                      </div>
                    </td>
                  </tr>
                } @empty {
                  <tr><td colspan="7"><app-empty-state /></td></tr>
                }
              </tbody>
            </table>
          </div>
        </div>
        @if (totalPages() > 1) {
          <div class="card-footer d-flex justify-content-between align-items-center">
            <small class="text-muted">Page {{ currentPage() + 1 }} of {{ totalPages() }}</small>
            <app-pagination [currentPage]="currentPage()" [totalPages]="totalPages()" (pageChange)="loadPage($event)" />
          </div>
        }
      </div>
    </div>
  `
})
export class CustomerListComponent implements OnInit {
  private readonly svc = inject(CustomerService);
  readonly items = signal<CustomerResponse[]>([]);
  readonly currentPage = signal(0);
  readonly totalPages = signal(0);

  ngOnInit(): void { this.loadPage(0); }

  loadPage(page: number): void {
    this.svc.list(page, 10).subscribe((res: ApiResponse<Page<CustomerResponse>>) => {
      this.items.set(res.data.content);
      this.currentPage.set(res.data.number);
      this.totalPages.set(res.data.totalPages);
    });
  }
}
