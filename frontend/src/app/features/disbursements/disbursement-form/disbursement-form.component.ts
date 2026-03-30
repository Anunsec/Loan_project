import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DisbursementService } from '../../../core/services/disbursement.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-disbursement-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Create Disbursement</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-4"><div class="form-floating"><input formControlName="applicationId" type="number" class="form-control" id="aid" placeholder="App"><label for="aid">Application ID</label></div></div>
            <div class="col-md-4"><div class="form-floating"><input formControlName="amount" type="number" step="0.01" class="form-control" id="amt" placeholder="Amount"><label for="amt">Amount</label></div></div>
            <div class="col-md-4"><div class="form-floating"><input formControlName="disbursementDate" type="date" class="form-control" id="dd" placeholder="Date"><label for="dd">Disbursement Date</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4"><a class="btn btn-outline-secondary" routerLink="/disbursements">Cancel</a><button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Create</button></div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class DisbursementFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(DisbursementService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false);
  readonly form = this.fb.nonNullable.group({
    applicationId: [0, [Validators.required, Validators.min(1)]], amount: [0, [Validators.required, Validators.min(0.01)]], disbursementDate: ['']
  });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.create(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Disbursement created'); this.router.navigate(['/disbursements']); }, error: () => this.loading.set(false) });
  }
}
