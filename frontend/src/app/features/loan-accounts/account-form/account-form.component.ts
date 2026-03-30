import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { LoanAccountService } from '../../../core/services/loan-account.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-account-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Create Loan Account</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-6"><div class="form-floating"><input formControlName="applicationId" type="number" class="form-control" id="aid" placeholder="App"><label for="aid">Application ID</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="sanctionedAmount" type="number" step="0.01" class="form-control" id="amt" placeholder="Amount"><label for="amt">Sanctioned Amount</label></div></div>
            <div class="col-md-4"><div class="form-floating"><input formControlName="interestRate" type="number" step="0.01" class="form-control" id="rate" placeholder="Rate"><label for="rate">Interest Rate</label></div></div>
            <div class="col-md-4"><div class="form-floating"><input formControlName="tenureMonths" type="number" class="form-control" id="tm" placeholder="Tenure"><label for="tm">Tenure (Months)</label></div></div>
            <div class="col-md-4"><div class="form-floating"><input formControlName="startDate" type="date" class="form-control" id="sd" placeholder="Start"><label for="sd">Start Date</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4"><a class="btn btn-outline-secondary" routerLink="/loan-accounts">Cancel</a><button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Create</button></div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class AccountFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(LoanAccountService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false);
  readonly form = this.fb.nonNullable.group({
    applicationId: [0, [Validators.required, Validators.min(1)]], sanctionedAmount: [0, [Validators.required, Validators.min(0.01)]],
    interestRate: [0, [Validators.required, Validators.min(0)]], tenureMonths: [0, [Validators.required, Validators.min(1)]], startDate: ['']
  });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.create(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Account created'); this.router.navigate(['/loan-accounts']); }, error: () => this.loading.set(false) });
  }
}
