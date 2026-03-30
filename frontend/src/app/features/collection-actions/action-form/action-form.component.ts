import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CollectionActionService } from '../../../core/services/collection-action.service';
import { ToastService } from '../../../shared/services/toast.service';
import { ActionType } from '../../../core/models/collections.model';

@Component({
  selector: 'app-action-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">Record Collection Action</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-6"><div class="form-floating"><input formControlName="loanAccountId" type="number" class="form-control" id="aid" placeholder="Account"><label for="aid">Loan Account ID</label></div></div>
            <div class="col-md-6"><div class="form-floating"><select formControlName="actionType" class="form-select" id="at">
              @for (t of types; track t) { <option [value]="t">{{ t }}</option> }
            </select><label for="at">Action Type</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="performedBy" type="text" class="form-control" id="pb" placeholder="By"><label for="pb">Performed By</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="actionDate" type="date" class="form-control" id="ad" placeholder="Date"><label for="ad">Action Date</label></div></div>
            <div class="col-12"><div class="form-floating"><textarea formControlName="notes" class="form-control" id="notes" placeholder="Notes" style="height:80px"></textarea><label for="notes">Notes</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4"><a class="btn btn-outline-secondary" routerLink="/collection-actions">Cancel</a><button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Record</button></div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class ActionFormComponent {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(CollectionActionService);
  private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly loading = signal(false); readonly types = Object.values(ActionType);
  readonly form = this.fb.nonNullable.group({
    loanAccountId: [0, [Validators.required, Validators.min(1)]], actionType: [ActionType.CALL as ActionType, Validators.required],
    notes: [''], actionDate: [''], performedBy: ['', Validators.required]
  });
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    this.svc.create(this.form.getRawValue()).subscribe({ next: () => { this.toast.success('Action recorded'); this.router.navigate(['/collection-actions']); }, error: () => this.loading.set(false) });
  }
}
