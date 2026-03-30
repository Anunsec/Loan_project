import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DocumentService } from '../../../core/services/document.service';
import { DocumentResponse } from '../../../core/models/customer.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-document-list', standalone: true,
  imports: [RouterLink, EmptyStateComponent, ReactiveFormsModule],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Documents</h2>
        <a class="btn btn-primary" routerLink="upload"><i class="bi bi-upload me-1"></i> Upload</a>
      </div>
      <div class="card shadow-sm border-0 mb-4">
        <div class="card-body">
          <form [formGroup]="searchForm" (ngSubmit)="search()" class="d-flex gap-2">
            <input formControlName="appId" type="number" class="form-control form-control-sm" style="width:200px" placeholder="Application ID">
            <button class="btn btn-sm btn-outline-primary" type="submit">Search</button>
          </form>
        </div>
      </div>
      <div class="card shadow-sm border-0">
        <div class="card-body p-0"><div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-dark"><tr><th>#</th><th>Application</th><th>Type</th><th>File URI</th><th>Status</th><th>Uploaded</th></tr></thead>
            <tbody>
              @for (d of items(); track d.documentId) {
                <tr><td>{{ d.documentId }}</td><td>{{ d.applicationId }}</td><td>{{ d.documentType }}</td><td class="small text-truncate" style="max-width:200px">{{ d.fileUri }}</td>
                <td><span class="badge" [class.bg-success]="d.status==='VERIFIED'" [class.bg-warning]="d.status==='PENDING'" [class.bg-danger]="d.status==='REJECTED'">{{ d.status }}</span></td>
                <td class="small text-muted">{{ d.uploadedDate }}</td></tr>
              } @empty { <tr><td colspan="6"><app-empty-state title="No documents" subtitle="Search by application ID or upload new documents." /></td></tr> }
            </tbody>
          </table>
        </div></div>
      </div>
    </div>
  `
})
export class DocumentListComponent {
  private readonly svc = inject(DocumentService);
  private readonly fb = inject(FormBuilder);
  readonly items = signal<DocumentResponse[]>([]);
  readonly searchForm = this.fb.nonNullable.group({ appId: [0, Validators.min(1)] });
  search(): void {
    const appId = this.searchForm.value.appId;
    if (appId && appId > 0) this.svc.getByApplicationId(appId).subscribe(res => this.items.set(res.data));
  }
}
