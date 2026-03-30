import { Component, inject, signal, OnInit } from '@angular/core';
import { AuthApiService } from '../../../core/services/auth-api.service';
import { AuditLog } from '../../../core/models/auth.model';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-audit-log-list', standalone: true, imports: [EmptyStateComponent],
  template: `
    <div class="container-fluid">
      <h2 class="h4 fw-bold mb-4">Audit Logs</h2>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>#</th><th>User</th><th>Action</th><th>Resource</th><th>Timestamp</th><th>Metadata</th></tr></thead>
          <tbody>
            @for (log of items(); track log.auditId) {
              <tr><td>{{ log.auditId }}</td><td>{{ log.userId }}</td>
              <td><span class="badge bg-secondary">{{ log.action }}</span></td><td>{{ log.resource }}</td>
              <td class="small text-muted">{{ log.timestamp }}</td><td class="small text-truncate" style="max-width:200px">{{ log.metadata }}</td></tr>
            } @empty { <tr><td colspan="6"><app-empty-state title="No audit logs" /></td></tr> }
          </tbody>
        </table>
      </div></div></div>
    </div>
  `
})
export class AuditLogListComponent implements OnInit {
  private readonly svc = inject(AuthApiService);
  readonly items = signal<AuditLog[]>([]);
  ngOnInit(): void { this.svc.getAuditLogs().subscribe(r => this.items.set(r.data)); }
}
