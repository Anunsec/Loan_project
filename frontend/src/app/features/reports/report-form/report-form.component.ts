import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ReportService } from '../../../core/services/report.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-report-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Generate Report</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-floating"><input formControlName="scope" type="text" class="form-control" id="scope" placeholder="Scope"><label for="scope">Report Scope</label></div>
          <div class="d-flex justify-content-end gap-2 mt-4"><a class="btn btn-outline-secondary" routerLink="/reports">Cancel</a><button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Generate</button></div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class ReportFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(ReportService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false);
  readonly form = this.fb.nonNullable.group({ scope: ['', Validators.required] });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.generate(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Report generated'); this.router.navigate(['/reports']); }, error: () => this.loading.set(false) });
  }
}
