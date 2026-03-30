import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RepaymentScheduleService } from '../../../core/services/repayment-schedule.service';
import { RepaymentScheduleResponse } from '../../../core/models/disbursement.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-schedule-list', standalone: true, imports: [EmptyStateComponent, ReactiveFormsModule],
  template: `
    <div class="container-fluid">
      <h2 class="h4 fw-bold mb-4">Repayment Schedules</h2>
      <div class="card shadow-sm border-0 mb-4"><div class="card-body">
        <form [formGroup]="sf" (ngSubmit)="search()" class="d-flex gap-2">
          <input formControlName="accountId" type="number" class="form-control form-control-sm" style="width:200px" placeholder="Loan Account ID">
          <button class="btn btn-sm btn-outline-primary">Search</button>
        </form>
      </div></div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Installment</th><th>Due Date</th><th>Principal</th><th>Interest</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>
            @for (s of items(); track s.scheduleId) {
              <tr><td>{{ s.scheduleId }}</td><td>{{ s.installmentNo }}</td><td>{{ s.dueDate }}</td>
              <td>₹{{ s.principalComponent }}</td><td>₹{{ s.interestComponent }}</td><td class="fw-semibold">₹{{ s.totalAmount }}</td>
              <td><span class="badge" [class.bg-info]="s.status==='DUE'" [class.bg-success]="s.status==='PAID'" [class.bg-danger]="s.status==='OVERDUE'">{{ s.status }}</span></td></tr>
            } @empty { <tr><td colspan="7"><app-empty-state title="No schedules" subtitle="Search by loan account ID" /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class ScheduleListComponent {
  private readonly svc = inject(RepaymentScheduleService); private readonly fb = inject(FormBuilder);
  readonly items = signal<RepaymentScheduleResponse[]>([]);
  readonly sf = this.fb.nonNullable.group({ accountId: [0, Validators.min(1)] });
  search(): void { const id = this.sf.value.accountId; if (id && id > 0) this.svc.getByLoanAccountId(id).subscribe(r => this.items.set(r.data)); }
}
