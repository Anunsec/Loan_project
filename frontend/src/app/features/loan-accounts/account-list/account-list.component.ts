import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoanAccountService } from '../../../core/services/loan-account.service';
import { LoanAccountResponse } from '../../../core/models/servicing.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-account-list', standalone: true, imports: [RouterLink, PaginationComponent, EmptyStateComponent],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Loan Accounts</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Account</a>
      </div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Application</th><th>Amount</th><th>Rate</th><th>Tenure</th><th>Start</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            @for (a of items(); track a.loanAccountId) {
              <tr><td>{{ a.loanAccountId }}</td><td>{{ a.applicationId }}</td><td class="fw-semibold">₹{{ a.sanctionedAmount }}</td>
              <td>{{ a.interestRate }}%</td><td>{{ a.tenureMonths }} mo</td><td class="small">{{ a.startDate }}</td>
              <td><span class="badge" [class.bg-success]="a.status==='ACTIVE'" [class.bg-secondary]="a.status==='CLOSED'" [class.bg-danger]="a.status==='NPA'">{{ a.status }}</span></td>
              <td><a class="btn btn-outline-info btn-sm" [routerLink]="['/loan-accounts', a.loanAccountId]"><i class="bi bi-eye"></i></a></td></tr>
            } @empty { <tr><td colspan="8"><app-empty-state /></td></tr> }
          </tbody>
        </table>
      </div></div>
      @if (totalPages() > 1) { <div class="card-footer d-flex justify-content-end"><app-pagination [currentPage]="currentPage()" [totalPages]="totalPages()" (pageChange)="loadPage($event)" /></div> }
      </div>
    </div>
  `
})
export class AccountListComponent implements OnInit {
  private readonly svc = inject(LoanAccountService);
  readonly items = signal<LoanAccountResponse[]>([]); readonly currentPage = signal(0); readonly totalPages = signal(0);
  ngOnInit(): void { this.loadPage(0); }
  loadPage(page: number): void { this.svc.list(page, 10).subscribe(r => { this.items.set(r.data.content); this.currentPage.set(r.data.number); this.totalPages.set(r.data.totalPages); }); }
}
