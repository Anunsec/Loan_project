import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RepaymentService } from '../../../core/services/repayment.service';
import { ToastService } from '../../../shared/services/toast.service';
import { RepaymentMode } from '../../../core/models/servicing.model';

@Component({
  selector: 'app-repayment-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Record Repayment</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-6"><div class="form-floating"><input formControlName="loanAccountId" type="number" class="form-control" id="laid" placeholder="Account"><label for="laid">Loan Account ID</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="amount" type="number" step="0.01" class="form-control" id="amt" placeholder="Amount"><label for="amt">Amount</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="paidDate" type="date" class="form-control" id="pd" placeholder="Date"><label for="pd">Paid Date</label></div></div>
            <div class="col-md-6"><div class="form-floating"><select formControlName="mode" class="form-select" id="mode">
              @for (m of modes; track m) { <option [value]="m">{{ m }}</option> }
            </select><label for="mode">Payment Mode</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4"><a class="btn btn-outline-secondary" routerLink="/repayments">Cancel</a><button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Record</button></div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class RepaymentFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(RepaymentService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false); readonly modes = Object.values(RepaymentMode);
  readonly form = this.fb.nonNullable.group({
    loanAccountId: [0, [Validators.required, Validators.min(1)]], amount: [0, [Validators.required, Validators.min(0.01)]],
    paidDate: [''], mode: [RepaymentMode.ONLINE as RepaymentMode, Validators.required]
  });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.record(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Repayment recorded'); this.router.navigate(['/repayments']); }, error: () => this.loading.set(false) });
  }
}
