import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DisbursementService } from '../../../core/services/disbursement.service';
import { DisbursementResponse } from '../../../core/models/disbursement.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-disbursement-list', standalone: true, imports: [RouterLink, EmptyStateComponent, ReactiveFormsModule],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Disbursements</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Disbursement</a>
      </div>
      <div class="card shadow-sm border-0 mb-4"><div class="card-body">
        <form [formGroup]="sf" (ngSubmit)="search()" class="d-flex gap-2">
          <input formControlName="appId" type="number" class="form-control form-control-sm" style="width:200px" placeholder="Application ID">
          <button class="btn btn-sm btn-outline-primary">Search</button>
        </form>
      </div></div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Application</th><th>Amount</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            @for (d of items(); track d.disbursementId) {
              <tr><td>{{ d.disbursementId }}</td><td>{{ d.applicationId }}</td><td class="fw-semibold">₹{{ d.amount }}</td><td class="small">{{ d.disbursementDate }}</td>
              <td><span class="badge" [class.bg-warning]="d.status==='PENDING'" [class.bg-success]="d.status==='PROCESSED'" [class.bg-danger]="d.status==='FAILED'">{{ d.status }}</span></td>
              <td><a class="btn btn-outline-info btn-sm" [routerLink]="['/disbursements', d.disbursementId]"><i class="bi bi-eye"></i></a></td></tr>
            } @empty { <tr><td colspan="6"><app-empty-state title="No disbursements" subtitle="Search by application ID" /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class DisbursementListComponent {
  private readonly svc = inject(DisbursementService); private readonly fb = inject(FormBuilder);
  readonly items = signal<DisbursementResponse[]>([]);
  readonly sf = this.fb.nonNullable.group({ appId: [0, Validators.min(1)] });
  search(): void { const id = this.sf.value.appId; if (id && id > 0) this.svc.getByApplicationId(id).subscribe(r => this.items.set([r.data])); }
}
