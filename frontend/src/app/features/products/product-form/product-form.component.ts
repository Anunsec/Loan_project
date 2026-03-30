import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LoanProductService } from '../../../core/services/loan-product.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-product-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0">
        <div class="card-header bg-white fw-semibold border-bottom">{{ isEdit() ? 'Edit' : 'Create' }} Loan Product</div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="row g-3">
              <div class="col-12"><div class="form-floating"><input formControlName="name" type="text" class="form-control" id="name" placeholder="Name"><label for="name">Product Name</label></div></div>
              <div class="col-md-6"><div class="form-floating"><input formControlName="interestRate" type="number" step="0.01" class="form-control" id="rate" placeholder="Rate"><label for="rate">Interest Rate (%)</label></div></div>
              <div class="col-md-6"><div class="form-floating"><input formControlName="minAmount" type="number" class="form-control" id="minAmt" placeholder="Min Amount"><label for="minAmt">Min Amount</label></div></div>
              <div class="col-md-6"><div class="form-floating"><input formControlName="maxAmount" type="number" class="form-control" id="maxAmt" placeholder="Max Amount"><label for="maxAmt">Max Amount</label></div></div>
              <div class="col-md-3"><div class="form-floating"><input formControlName="minTenure" type="number" class="form-control" id="minT" placeholder="Min"><label for="minT">Min Tenure</label></div></div>
              <div class="col-md-3"><div class="form-floating"><input formControlName="maxTenure" type="number" class="form-control" id="maxT" placeholder="Max"><label for="maxT">Max Tenure</label></div></div>
            </div>
            <div class="d-flex justify-content-end gap-2 mt-4">
              <a class="btn btn-outline-secondary" routerLink="/products">Cancel</a>
              <button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Save</button>
            </div>
          </form>
        </div>
      </div>
    </div></div></div>
  `
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(LoanProductService);
  private readonly route = inject(ActivatedRoute); private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly isEdit = signal(false); readonly loading = signal(false); private editId = 0;
  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required], interestRate: [0, [Validators.required, Validators.min(0)]],
    minAmount: [0, [Validators.required, Validators.min(1)]], maxAmount: [0, [Validators.required, Validators.min(1)]],
    minTenure: [0, [Validators.required, Validators.min(1)]], maxTenure: [0, [Validators.required, Validators.min(1)]]
  });
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.isEdit.set(true); this.editId = +id; this.svc.getById(this.editId).subscribe(res => this.form.patchValue(res.data)); }
  }
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    const obs = this.isEdit() ? this.svc.update(this.editId, this.form.getRawValue()) : this.svc.create(this.form.getRawValue());
    obs.subscribe({ next: () => { this.toast.success('Saved'); this.router.navigate(['/products']); }, error: () => this.loading.set(false) });
  }
}
