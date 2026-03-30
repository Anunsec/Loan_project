import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EligibilityRuleService } from '../../../core/services/eligibility-rule.service';
import { EligibilityRuleResponse, ProductStatus } from '../../../core/models/product.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-rule-list', standalone: true, imports: [RouterLink, EmptyStateComponent, ReactiveFormsModule],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Eligibility Rules</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Rule</a>
      </div>
      <div class="card shadow-sm border-0 mb-4"><div class="card-body">
        <form [formGroup]="sf" (ngSubmit)="search()" class="d-flex gap-2">
          <input formControlName="productId" type="number" class="form-control form-control-sm" style="width:200px" placeholder="Product ID">
          <button class="btn btn-sm btn-outline-primary" type="submit">Search</button>
        </form>
      </div></div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Product</th><th>Rule Expression</th><th>Status</th></tr></thead>
          <tbody>
            @for (r of items(); track r.ruleId) {
              <tr><td>{{ r.ruleId }}</td><td>{{ r.productId }}</td><td class="small">{{ r.ruleExpression }}</td>
              <td><span class="badge" [class.bg-success]="r.status==='ACTIVE'" [class.bg-secondary]="r.status==='INACTIVE'">{{ r.status }}</span></td></tr>
            } @empty { <tr><td colspan="4"><app-empty-state title="No rules" subtitle="Search by product ID" /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class RuleListComponent {
  private readonly svc = inject(EligibilityRuleService);
  private readonly fb = inject(FormBuilder);
  readonly items = signal<EligibilityRuleResponse[]>([]);
  readonly sf = this.fb.nonNullable.group({ productId: [0, Validators.min(1)] });
  search(): void {
    const pid = this.sf.value.productId;
    if (pid && pid > 0) this.svc.getByProductId(pid).subscribe(r => this.items.set(r.data));
  }
}
