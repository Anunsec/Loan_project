import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar bg-white border-end shadow-sm" [class.collapsed]="collapsed()">
      <div class="sidebar-header d-flex justify-content-end p-2 border-bottom">
        <button class="btn btn-sm btn-outline-secondary border-0" (click)="toggleCollapse()">
          <i class="bi" [class.bi-chevron-left]="!collapsed()" [class.bi-chevron-right]="collapsed()"></i>
        </button>
      </div>
      <nav class="sidebar-nav p-2">
        @for (group of navGroups; track group.title) {
          @if (!collapsed()) {
            <div class="text-uppercase small text-muted fw-semibold px-3 mt-3 mb-1">{{ group.title }}</div>
          }
          @for (item of group.items; track item.route) {
            <a [routerLink]="item.route" routerLinkActive="active"
               class="nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-2 mb-1 text-dark"
               [title]="item.label">
              <i class="bi {{ item.icon }} fs-5"></i>
              @if (!collapsed()) {
                <span class="small">{{ item.label }}</span>
              }
            </a>
          }
        }
      </nav>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      min-height: calc(100vh - 56px);
      position: fixed;
      top: 56px;
      left: 0;
      overflow-y: auto;
      transition: width 0.2s ease;
      z-index: 1020;
    }
    .sidebar.collapsed { width: 60px; }
    .nav-link:hover { background-color: #f0f4ff; }
    .nav-link.active {
      background-color: #e7eeff;
      color: #0d6efd !important;
      font-weight: 600;
    }
  `]
})
export class SidebarComponent {
  readonly collapsed = signal(false);

  readonly navGroups: NavGroup[] = [
    {
      title: 'Overview',
      items: [
        { label: 'Dashboard', icon: 'bi-speedometer2', route: '/dashboard' }
      ]
    },
    {
      title: 'Customer Management',
      items: [
        { label: 'Customers', icon: 'bi-people', route: '/customers' },
        { label: 'Loan Applications', icon: 'bi-file-earmark-text', route: '/loan-applications' },
        { label: 'Documents', icon: 'bi-folder2-open', route: '/documents' }
      ]
    },
    {
      title: 'Products',
      items: [
        { label: 'Loan Products', icon: 'bi-box-seam', route: '/products' },
        { label: 'Eligibility Rules', icon: 'bi-sliders', route: '/eligibility-rules' }
      ]
    },
    {
      title: 'Underwriting',
      items: [
        { label: 'Credit Scores', icon: 'bi-graph-up-arrow', route: '/credit-scores' },
        { label: 'Decisions', icon: 'bi-clipboard-check', route: '/underwriting-decisions' }
      ]
    },
    {
      title: 'Disbursement',
      items: [
        { label: 'Disbursements', icon: 'bi-cash-stack', route: '/disbursements' },
        { label: 'Repayment Schedules', icon: 'bi-calendar3', route: '/repayment-schedules' }
      ]
    },
    {
      title: 'Servicing',
      items: [
        { label: 'Loan Accounts', icon: 'bi-wallet2', route: '/loan-accounts' },
        { label: 'Repayments', icon: 'bi-receipt', route: '/repayments' }
      ]
    },
    {
      title: 'Collections',
      items: [
        { label: 'Delinquency', icon: 'bi-exclamation-triangle', route: '/delinquency' },
        { label: 'Collection Actions', icon: 'bi-telephone', route: '/collection-actions' }
      ]
    },
    {
      title: 'System',
      items: [
        { label: 'Notifications', icon: 'bi-bell', route: '/notifications' },
        { label: 'Reports', icon: 'bi-bar-chart-line', route: '/reports' },
        { label: 'Users', icon: 'bi-person-gear', route: '/users' },
        { label: 'Audit Logs', icon: 'bi-shield-lock', route: '/audit-logs' }
      ]
    }
  ];

  toggleCollapse(): void {
    this.collapsed.update(v => !v);
  }
}
