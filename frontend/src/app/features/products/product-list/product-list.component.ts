import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoanProductService } from '../../../core/services/loan-product.service';
import { LoanProductResponse } from '../../../core/models/product.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ConfirmModalService } from '../../../shared/services/confirm-modal.service';
import { ConfirmModalComponent } from '../../../shared/components/confirm-modal/confirm-modal.component';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-product-list', standalone: true,
  imports: [RouterLink, PaginationComponent, EmptyStateComponent, ConfirmModalComponent],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Loan Products</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Product</a>
      </div>
      <div class="card shadow-sm border-0">
        <div class="card-body p-0"><div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-dark"><tr><th>#</th><th>Name</th><th>Interest</th><th>Min Amt</th><th>Max Amt</th><th>Tenure Range</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              @for (p of items(); track p.productId) {
                <tr>
                  <td>{{ p.productId }}</td><td class="fw-semibold">{{ p.name }}</td><td>{{ p.interestRate }}%</td>
                  <td>₹{{ p.minAmount }}</td><td>₹{{ p.maxAmount }}</td><td>{{ p.minTenure }}-{{ p.maxTenure }} mo</td>
                  <td><span class="badge" [class.bg-success]="p.status==='ACTIVE'" [class.bg-secondary]="p.status==='INACTIVE'">{{ p.status }}</span></td>
                  <td><div class="btn-group btn-group-sm">
                    <a class="btn btn-outline-info" [routerLink]="['/products', p.productId]"><i class="bi bi-eye"></i></a>
                    <a class="btn btn-outline-warning" [routerLink]="['/products/edit', p.productId]"><i class="bi bi-pencil"></i></a>
                    <button class="btn btn-outline-danger" (click)="onDelete(p.productId)"><i class="bi bi-trash"></i></button>
                  </div></td>
                </tr>
              } @empty { <tr><td colspan="8"><app-empty-state /></td></tr> }
            </tbody>
          </table>
        </div></div>
        @if (totalPages() > 1) {
          <div class="card-footer d-flex justify-content-end">
            <app-pagination [currentPage]="currentPage()" [totalPages]="totalPages()" (pageChange)="loadPage($event)" />
          </div>
        }
      </div>
      <app-confirm-modal />
    </div>
  `
})
export class ProductListComponent implements OnInit {
  private readonly svc = inject(LoanProductService);
  private readonly confirmModal = inject(ConfirmModalService);
  private readonly toast = inject(ToastService);
  readonly items = signal<LoanProductResponse[]>([]);
  readonly currentPage = signal(0);
  readonly totalPages = signal(0);
  ngOnInit(): void { this.loadPage(0); }
  loadPage(page: number): void {
    this.svc.list(page, 10).subscribe(res => { this.items.set(res.data.content); this.currentPage.set(res.data.number); this.totalPages.set(res.data.totalPages); });
  }
  onDelete(id: number): void {
    this.confirmModal.confirm('Are you sure you want to deactivate this product?').subscribe(ok => {
      if (ok) this.svc.deactivate(id).subscribe(() => { this.toast.success('Product deactivated'); this.loadPage(this.currentPage()); });
    });
  }
}
