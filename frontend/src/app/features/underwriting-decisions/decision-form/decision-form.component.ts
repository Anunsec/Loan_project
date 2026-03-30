import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UnderwritingDecisionService } from '../../../core/services/underwriting-decision.service';
import { ToastService } from '../../../shared/services/toast.service';
import { DecisionType } from '../../../core/models/underwriting.model';

@Component({
  selector: 'app-decision-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Record Underwriting Decision</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-6"><div class="form-floating"><input formControlName="applicationId" type="number" class="form-control" id="aid" placeholder="App"><label for="aid">Application ID</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="underwriterId" type="number" class="form-control" id="uid" placeholder="UW"><label for="uid">Underwriter ID</label></div></div>
            <div class="col-md-6"><div class="form-floating"><select formControlName="decision" class="form-select" id="dec">
              @for (d of decisions; track d) { <option [value]="d">{{ d }}</option> }
            </select><label for="dec">Decision</label></div></div>
            <div class="col-md-6"><div class="form-floating"><textarea formControlName="remarks" class="form-control" id="rem" placeholder="Remarks" style="height:56px"></textarea><label for="rem">Remarks</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4">
            <a class="btn btn-outline-secondary" routerLink="/underwriting-decisions">Cancel</a>
            <button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Save</button>
          </div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class DecisionFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(UnderwritingDecisionService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false); readonly decisions = Object.values(DecisionType);
  readonly form = this.fb.nonNullable.group({
    applicationId: [0, [Validators.required, Validators.min(1)]], underwriterId: [0, [Validators.required, Validators.min(1)]],
    decision: [DecisionType.APPROVE as DecisionType, Validators.required], remarks: ['', Validators.required]
  });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.record(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Decision recorded'); this.router.navigate(['/underwriting-decisions']); }, error: () => this.loading.set(false) });
  }
}
