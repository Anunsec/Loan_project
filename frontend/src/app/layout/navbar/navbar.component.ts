import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TokenService } from '../../core/auth/services/token.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary fixed-top shadow-sm">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold d-flex align-items-center gap-2" routerLink="/dashboard">
          <i class="bi bi-bank2 fs-5"></i>
          LoanSys360
        </a>
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link" routerLink="/dashboard" routerLinkActive="active">
                <i class="bi bi-speedometer2 me-1"></i> Dashboard
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/customers" routerLinkActive="active">
                <i class="bi bi-people me-1"></i> Customers
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/loan-applications" routerLinkActive="active">
                <i class="bi bi-file-earmark-text me-1"></i> Applications
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/loan-accounts" routerLinkActive="active">
                <i class="bi bi-wallet2 me-1"></i> Accounts
              </a>
            </li>
          </ul>
          <div class="dropdown">
            <button class="btn btn-outline-light btn-sm dropdown-toggle d-flex align-items-center gap-2"
                    type="button" data-bs-toggle="dropdown">
              <i class="bi bi-person-circle"></i>
              {{ tokenService.userName() }}
            </button>
            <ul class="dropdown-menu dropdown-menu-end">
              <li><span class="dropdown-item-text text-muted small">{{ tokenService.userRole() }}</span></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item" routerLink="/notifications"><i class="bi bi-bell me-2"></i>Notifications</a></li>
              <li><a class="dropdown-item text-danger" (click)="logout()"><i class="bi bi-box-arrow-right me-2"></i>Logout</a></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { z-index: 1030; }
    .nav-link { font-weight: 500; font-size: 0.9rem; }
    .nav-link.active { color: #fff !important; }
  `]
})
export class NavbarComponent {
  readonly tokenService = inject(TokenService);

  logout(): void {
    this.tokenService.clearAuth();
    window.location.href = '/auth/login';
  }
}
