import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LoanApplicationService } from '../../../core/services/loan-application.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-loan-app-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0">
        <div class="card-header bg-white border-bottom"><h5 class="mb-0 fw-semibold">{{ isEdit() ? 'Edit' : 'Submit' }} Loan Application</h5></div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="row g-3">
              <div class="col-md-6"><div class="form-floating"><input formControlName="customerId" type="number" class="form-control" id="cid" placeholder="Customer ID"><label for="cid">Customer ID</label></div></div>
              <div class="col-md-6"><div class="form-floating"><input formControlName="productId" type="number" class="form-control" id="pid" placeholder="Product ID"><label for="pid">Product ID</label></div></div>
              <div class="col-md-6"><div class="form-floating"><input formControlName="requestedAmount" type="number" class="form-control" id="amt" placeholder="Amount"><label for="amt">Requested Amount</label></div></div>
              <div class="col-md-6"><div class="form-floating"><input formControlName="tenureMonths" type="number" class="form-control" id="tenure" placeholder="Tenure"><label for="tenure">Tenure (Months)</label></div></div>
            </div>
            <div class="d-flex justify-content-end gap-2 mt-4">
              <a class="btn btn-outline-secondary" routerLink="/loan-applications">Cancel</a>
              <button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Save</button>
            </div>
          </form>
        </div>
      </div>
    </div></div></div>
  `
})
export class LoanAppFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly svc = inject(LoanApplicationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  readonly isEdit = signal(false);
  readonly loading = signal(false);
  private editId = 0;
  readonly form = this.fb.nonNullable.group({
    customerId: [0, [Validators.required, Validators.min(1)]],
    productId: [0, [Validators.required, Validators.min(1)]],
    requestedAmount: [0, [Validators.required, Validators.min(1)]],
    tenureMonths: [0, [Validators.required, Validators.min(1)]]
  });
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.isEdit.set(true); this.editId = +id;
      this.svc.getById(this.editId).subscribe(res => this.form.patchValue(res.data));
    }
  }
  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const obs = this.isEdit() ? this.svc.update(this.editId, this.form.getRawValue()) : this.svc.submit(this.form.getRawValue());
    obs.subscribe({ next: () => { this.toast.success(this.isEdit() ? 'Updated' : 'Submitted'); this.router.navigate(['/loan-applications']); }, error: () => this.loading.set(false) });
  }
}
