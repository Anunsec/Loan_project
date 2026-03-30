import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DelinquencyService } from '../../../core/services/delinquency.service';
import { ToastService } from '../../../shared/services/toast.service';
import { DelinquencyBucket } from '../../../core/models/collections.model';

@Component({
  selector: 'app-delinquency-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Record Delinquency</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-6"><div class="form-floating"><input formControlName="loanAccountId" type="number" class="form-control" id="aid" placeholder="Account"><label for="aid">Loan Account ID</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="daysPastDue" type="number" class="form-control" id="dpd" placeholder="DPD"><label for="dpd">Days Past Due</label></div></div>
            <div class="col-md-6"><div class="form-floating"><select formControlName="bucket" class="form-select" id="bkt">
              @for (b of buckets; track b) { <option [value]="b">{{ b }}</option> }
            </select><label for="bkt">Bucket</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="recordedDate" type="date" class="form-control" id="rd" placeholder="Date"><label for="rd">Recorded Date</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4"><a class="btn btn-outline-secondary" routerLink="/delinquency">Cancel</a><button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Record</button></div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class DelinquencyFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(DelinquencyService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false); readonly buckets = Object.values(DelinquencyBucket);
  readonly form = this.fb.nonNullable.group({
    loanAccountId: [0, [Validators.required, Validators.min(1)]], daysPastDue: [0, [Validators.required, Validators.min(1)]],
    bucket: [DelinquencyBucket.BUCKET_0_30 as DelinquencyBucket, Validators.required], recordedDate: ['']
  });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.create(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Recorded'); this.router.navigate(['/delinquency']); }, error: () => this.loading.set(false) });
  }
}
