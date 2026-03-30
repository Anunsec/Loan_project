import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DelinquencyService } from '../../../core/services/delinquency.service';
import { DelinquencyResponse } from '../../../core/models/collections.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-delinquency-list', standalone: true, imports: [RouterLink, EmptyStateComponent],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Delinquency Records</h2>
        <a class="btn btn-primary" routerLink="create"><i class="bi bi-plus-lg me-1"></i> New Record</a>
      </div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>Account</th><th>Days Past Due</th><th>Bucket</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            @for (d of items(); track d.delinquencyId) {
              <tr><td>{{ d.delinquencyId }}</td><td>{{ d.loanAccountId }}</td><td class="fw-semibold">{{ d.daysPastDue }}</td>
              <td><span class="badge bg-dark">{{ d.bucket }}</span></td>
              <td><span class="badge" [class.bg-danger]="d.status==='ACTIVE'" [class.bg-success]="d.status==='RESOLVED'">{{ d.status }}</span></td>
              <td class="small text-muted">{{ d.recordedDate }}</td>
              <td><div class="btn-group btn-group-sm">
                <a class="btn btn-outline-info" [routerLink]="['/delinquency', d.delinquencyId]"><i class="bi bi-eye"></i></a>
                @if (d.status === 'ACTIVE') { <button class="btn btn-outline-success" (click)="resolve(d.delinquencyId)"><i class="bi bi-check-lg"></i></button> }
              </div></td></tr>
            } @empty { <tr><td colspan="7"><app-empty-state /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class DelinquencyListComponent implements OnInit {
  private readonly svc = inject(DelinquencyService); private readonly toast = inject(ToastService);
  readonly items = signal<DelinquencyResponse[]>([]);
  ngOnInit(): void { this.load(); }
  load(): void { this.svc.getAll().subscribe(r => this.items.set(r.data)); }
  resolve(id: number): void { this.svc.resolve(id).subscribe(() => { this.toast.success('Resolved'); this.load(); }); }
}
