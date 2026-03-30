import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UnderwritingDecisionService } from '../../../core/services/underwriting-decision.service';
import { UnderwritingDecisionResponse } from '../../../core/models/underwriting.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-decision-list', standalone: true, imports: [RouterLink, EmptyStateComponent, ReactiveFormsModule],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Underwriting Decisions</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Decision</a>
      </div>
      <div class="card shadow-sm border-0 mb-4"><div class="card-body">
        <form [formGroup]="sf" (ngSubmit)="search()" class="d-flex gap-2">
          <input formControlName="appId" type="number" class="form-control form-control-sm" style="width:200px" placeholder="Application ID">
          <button class="btn btn-sm btn-outline-primary">Search</button>
        </form>
      </div></div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Application</th><th>Underwriter</th><th>Decision</th><th>Remarks</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            @for (d of items(); track d.decisionId) {
              <tr><td>{{ d.decisionId }}</td><td>{{ d.applicationId }}</td><td>{{ d.underwriterId }}</td>
              <td><span class="badge" [class.bg-success]="d.decision==='APPROVE'" [class.bg-danger]="d.decision==='REJECT'" [class.bg-warning]="d.decision==='CONDITIONAL'">{{ d.decision }}</span></td>
              <td class="small">{{ d.remarks }}</td><td class="small text-muted">{{ d.decisionDate }}</td>
              <td><a class="btn btn-outline-info btn-sm" [routerLink]="['/underwriting-decisions', d.decisionId]"><i class="bi bi-eye"></i></a></td></tr>
            } @empty { <tr><td colspan="7"><app-empty-state title="No decisions" subtitle="Search by application ID" /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class DecisionListComponent {
  private readonly svc = inject(UnderwritingDecisionService); private readonly fb = inject(FormBuilder);
  readonly items = signal<UnderwritingDecisionResponse[]>([]);
  readonly sf = this.fb.nonNullable.group({ appId: [0, Validators.min(1)] });
  search(): void { const id = this.sf.value.appId; if (id && id > 0) this.svc.getByApplicationId(id).subscribe(r => this.items.set(r.data)); }
}
