import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EligibilityRuleService } from '../../../core/services/eligibility-rule.service';
import { ToastService } from '../../../shared/services/toast.service';
import { ProductStatus } from '../../../core/models/product.model';

@Component({
  selector: 'app-rule-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0">
        <div class="card-header bg-white fw-semibold border-bottom">{{ isEdit() ? 'Edit' : 'Create' }} Eligibility Rule</div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="row g-3">
              <div class="col-md-4"><div class="form-floating"><input formControlName="productId" type="number" class="form-control" id="pid" placeholder="Product"><label for="pid">Product ID</label></div></div>
              <div class="col-md-4"><div class="form-floating"><input formControlName="ruleExpression" type="text" class="form-control" id="expr" placeholder="Expression"><label for="expr">Rule Expression</label></div></div>
              <div class="col-md-4"><div class="form-floating"><select formControlName="status" class="form-select" id="st">
                @for (s of statuses; track s) { <option [value]="s">{{ s }}</option> }
              </select><label for="st">Status</label></div></div>
            </div>
            <div class="d-flex justify-content-end gap-2 mt-4">
              <a class="btn btn-outline-secondary" routerLink="/eligibility-rules">Cancel</a>
              <button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Save</button>
            </div>
          </form>
        </div>
      </div>
    </div></div></div>
  `
})
export class RuleFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(EligibilityRuleService);
  private readonly route = inject(ActivatedRoute); private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly isEdit = signal(false); readonly loading = signal(false); private editId = 0;
  readonly statuses = Object.values(ProductStatus);
  readonly form = this.fb.nonNullable.group({
    productId: [0, [Validators.required, Validators.min(1)]], ruleExpression: ['', Validators.required], status: [ProductStatus.ACTIVE as ProductStatus, Validators.required]
  });
  ngOnInit(): void { const id = this.route.snapshot.paramMap.get('id'); if (id) { this.isEdit.set(true); this.editId = +id; } }
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    const obs = this.isEdit() ? this.svc.update(this.editId, this.form.getRawValue()) : this.svc.create(this.form.getRawValue());
    obs.subscribe({ next: () => { this.toast.success('Saved'); this.router.navigate(['/eligibility-rules']); }, error: () => this.loading.set(false) });
  }
}
