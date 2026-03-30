import { Component, inject, signal, OnInit } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';
import { NotificationResponse } from '../../../core/models/notification.model';
import { TokenService } from '../../../core/auth/services/token.service';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-notification-list', standalone: true, imports: [PaginationComponent, EmptyStateComponent],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="h4 fw-bold mb-0">Notifications</h2>
        <button class="btn btn-outline-primary btn-sm" (click)="markAllRead()"><i class="bi bi-check-all me-1"></i> Mark All Read</button>
      </div>
      <div class="card shadow-sm border-0"><div class="card-body p-0"><div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-dark"><tr><th>Message</th><th>Category</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            @for (n of items(); track n.notificationId) {
              <tr [class.table-light]="n.status==='UNREAD'">
                <td [class.fw-semibold]="n.status==='UNREAD'">{{ n.message }}</td>
                <td><span class="badge bg-secondary">{{ n.category }}</span></td>
                <td><span class="badge" [class.bg-warning]="n.status==='UNREAD'" [class.bg-success]="n.status==='READ'">{{ n.status }}</span></td>
                <td class="small text-muted">{{ n.createdDate }}</td>
                <td><div class="btn-group btn-group-sm">
                  @if (n.status === 'UNREAD') { <button class="btn btn-outline-success" (click)="markRead(n.notificationId)"><i class="bi bi-check"></i></button> }
                  <button class="btn btn-outline-danger" (click)="remove(n.notificationId)"><i class="bi bi-trash"></i></button>
                </div></td>
              </tr>
            } @empty { <tr><td colspan="5"><app-empty-state title="No notifications" subtitle="You're all caught up!" /></td></tr> }
          </tbody>
        </table>
      </div></div>
      @if (totalPages() > 1) { <div class="card-footer d-flex justify-content-end"><app-pagination [currentPage]="currentPage()" [totalPages]="totalPages()" (pageChange)="loadPage($event)" /></div> }
      </div>
    </div>
  `
})
export class NotificationListComponent implements OnInit {
  private readonly svc = inject(NotificationService); private readonly tokenService = inject(TokenService); private readonly toast = inject(ToastService);
  readonly items = signal<NotificationResponse[]>([]); readonly currentPage = signal(0); readonly totalPages = signal(0);
  ngOnInit(): void { this.loadPage(0); }
  loadPage(page: number): void {
    this.svc.getByUserId(this.tokenService.userId(), page, 10).subscribe(r => { this.items.set(r.data.content); this.currentPage.set(r.data.number); this.totalPages.set(r.data.totalPages); });
  }
  markRead(id: number): void { this.svc.markAsRead(id).subscribe(() => this.loadPage(this.currentPage())); }
  markAllRead(): void { this.svc.markAllAsRead(this.tokenService.userId()).subscribe(() => { this.toast.success('All marked as read'); this.loadPage(this.currentPage()); }); }
  remove(id: number): void { this.svc.delete(id).subscribe(() => { this.toast.success('Notification deleted'); this.loadPage(this.currentPage()); }); }
}
