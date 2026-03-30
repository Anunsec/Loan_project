import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RepaymentService } from '../../../core/services/repayment.service';
import { RepaymentResponse } from '../../../core/models/servicing.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-repayment-list', standalone: true, imports: [RouterLink, EmptyStateComponent, ReactiveFormsModule],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Repayments</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> Record Repayment</a>
      </div>
      <div class="card shadow-sm border-0 mb-4"><div class="card-body">
        <form [formGroup]="sf" (ngSubmit)="search()" class="d-flex gap-2">
          <input formControlName="accountId" type="number" class="form-control form-control-sm" style="width:200px" placeholder="Loan Account ID">
          <button class="btn btn-sm btn-outline-primary">Search</button>
        </form>
      </div></div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Account</th><th>Amount</th><th>Mode</th><th>Status</th><th>Paid Date</th></tr></thead>
          <tbody>
            @for (r of items(); track r.repaymentId) {
              <tr><td>{{ r.repaymentId }}</td><td>{{ r.loanAccountId }}</td><td class="fw-semibold">₹{{ r.amount }}</td>
              <td><span class="badge bg-info">{{ r.mode }}</span></td>
              <td><span class="badge" [class.bg-success]="r.status==='SUCCESS'" [class.bg-danger]="r.status==='FAILED'" [class.bg-warning]="r.status==='PENDING'">{{ r.status }}</span></td>
              <td class="small text-muted">{{ r.paidDate }}</td></tr>
            } @empty { <tr><td colspan="6"><app-empty-state title="No repayments" subtitle="Search by loan account ID" /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class RepaymentListComponent {
  private readonly svc = inject(RepaymentService); private readonly fb = inject(FormBuilder);
  readonly items = signal<RepaymentResponse[]>([]);
  readonly sf = this.fb.nonNullable.group({ accountId: [0, Validators.min(1)] });
  search(): void { const id = this.sf.value.accountId; if (id && id > 0) this.svc.getByLoanAccountId(id).subscribe(r => this.items.set(r.data)); }
}
