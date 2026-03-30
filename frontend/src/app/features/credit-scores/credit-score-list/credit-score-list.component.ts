import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CreditScoreService } from '../../../core/services/credit-score.service';
import { CreditScoreResponse } from '../../../core/models/underwriting.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-credit-score-list', standalone: true, imports: [RouterLink, EmptyStateComponent, ReactiveFormsModule],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Credit Scores</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Score</a>
      </div>
      <div class="card shadow-sm border-0 mb-4"><div class="card-body">
        <form [formGroup]="sf" (ngSubmit)="search()" class="d-flex gap-2">
          <input formControlName="appId" type="number" class="form-control form-control-sm" style="width:200px" placeholder="Application ID">
          <button class="btn btn-sm btn-outline-primary" type="submit">Search</button>
        </form>
      </div></div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Application</th><th>Score</th><th>Report Ref</th><th>Generated</th></tr></thead>
          <tbody>
            @for (s of items(); track s.scoreId) {
              <tr><td>{{ s.scoreId }}</td><td>{{ s.applicationId }}</td>
              <td><span class="badge fs-6" [class.bg-success]="s.scoreValue >= 700" [class.bg-warning]="s.scoreValue >= 500 && s.scoreValue < 700" [class.bg-danger]="s.scoreValue < 500">{{ s.scoreValue }}</span></td>
              <td class="small">{{ s.reportRef }}</td><td class="small text-muted">{{ s.generatedDate }}</td></tr>
            } @empty { <tr><td colspan="5"><app-empty-state title="No scores" subtitle="Search by application ID" /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class CreditScoreListComponent {
  private readonly svc = inject(CreditScoreService); private readonly fb = inject(FormBuilder);
  readonly items = signal<CreditScoreResponse[]>([]);
  readonly sf = this.fb.nonNullable.group({ appId: [0, Validators.min(1)] });
  search(): void { const id = this.sf.value.appId; if (id && id > 0) this.svc.getByApplicationId(id).subscribe(r => this.items.set(r.data)); }
}
