import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CreditScoreService } from '../../../core/services/credit-score.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-credit-score-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Record Credit Score</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-4"><div class="form-floating"><input formControlName="applicationId" type="number" class="form-control" id="aid" placeholder="App ID"><label for="aid">Application ID</label></div></div>
            <div class="col-md-4"><div class="form-floating"><input formControlName="scoreValue" type="number" class="form-control" id="sv" placeholder="Score"><label for="sv">Score Value</label></div></div>
            <div class="col-md-4"><div class="form-floating"><input formControlName="reportRef" type="text" class="form-control" id="ref" placeholder="Ref"><label for="ref">Report Ref</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4">
            <a class="btn btn-outline-secondary" routerLink="/credit-scores">Cancel</a>
            <button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Save</button>
          </div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class CreditScoreFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(CreditScoreService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false);
  readonly form = this.fb.nonNullable.group({
    applicationId: [0, [Validators.required, Validators.min(1)]], scoreValue: [0, [Validators.required, Validators.min(0)]], reportRef: ['', Validators.required]
  });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.create(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Credit score recorded'); this.router.navigate(['/credit-scores']); }, error: () => this.loading.set(false) });
  }
}
