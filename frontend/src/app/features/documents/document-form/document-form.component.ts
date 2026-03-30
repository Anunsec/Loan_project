import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DocumentService } from '../../../core/services/document.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-document-form', standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0">
        <div class="card-header bg-white fw-semibold border-bottom">Upload Document</div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="row g-3">
              <div class="col-md-4"><div class="form-floating"><input formControlName="applicationId" type="number" class="form-control" id="appId" placeholder="App ID"><label for="appId">Application ID</label></div></div>
              <div class="col-md-4"><div class="form-floating"><input formControlName="documentType" type="text" class="form-control" id="dtype" placeholder="Type"><label for="dtype">Document Type</label></div></div>
              <div class="col-md-4"><div class="form-floating"><input formControlName="fileUri" type="text" class="form-control" id="uri" placeholder="File URI"><label for="uri">File URI</label></div></div>
            </div>
            <div class="d-flex justify-content-end gap-2 mt-4">
              <a class="btn btn-outline-secondary" routerLink="/documents">Cancel</a>
              <button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Upload</button>
            </div>
          </form>
        </div>
      </div>
    </div></div></div>
  `
})
export class DocumentFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly svc = inject(DocumentService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  readonly loading = signal(false);
  readonly form = this.fb.nonNullable.group({
    applicationId: [0, [Validators.required, Validators.min(1)]],
    documentType: ['', Validators.required],
    fileUri: ['', Validators.required]
  });
  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.svc.upload(this.form.getRawValue()).subscribe({
      next: () => { this.toast.success('Document uploaded'); this.router.navigate(['/documents']); },
      error: () => this.loading.set(false)
    });
  }
}
