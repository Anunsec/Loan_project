import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReportService } from '../../core/services/report.service';
import { ReportSummary } from '../../core/models/report.model';

interface KpiCard {
  label: string;
  value: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container-fluid">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 class="h4 fw-bold mb-1">Dashboard</h2>
          <p class="text-muted small mb-0">Welcome to LoanSys360 — Enterprise Loan Management</p>
        </div>
      </div>

      <!-- KPI Summary Cards -->
      <div class="row g-4 mb-4">
        @for (kpi of kpis(); track kpi.label) {
          <div class="col-xl-3 col-md-6">
            <div class="card border-0 shadow-sm h-100 card-hover">
              <div class="card-body d-flex align-items-center gap-3">
                <div class="rounded-3 p-3" [style.background-color]="kpi.color + '20'">
                  <i class="bi {{ kpi.icon }} fs-4" [style.color]="kpi.color"></i>
                </div>
                <div>
                  <div class="text-muted small">{{ kpi.label }}</div>
                  <div class="fs-4 fw-bold">{{ kpi.value }}</div>
                </div>
              </div>
            </div>
          </div>
        }
      </div>

      <!-- Quick Action Cards -->
      <div class="row g-4 mb-4">
        <div class="col-lg-8">
          <div class="card shadow-sm border-0">
            <div class="card-header bg-white fw-semibold border-bottom">
              <i class="bi bi-lightning-charge me-2"></i>Quick Actions
            </div>
            <div class="card-body">
              <div class="row g-3">
                <div class="col-md-4">
                  <a routerLink="/customers/create" class="btn btn-outline-primary w-100 py-3">
                    <i class="bi bi-person-plus d-block fs-4 mb-1"></i>
                    New Customer
                  </a>
                </div>
                <div class="col-md-4">
                  <a routerLink="/loan-applications/create" class="btn btn-outline-success w-100 py-3">
                    <i class="bi bi-file-earmark-plus d-block fs-4 mb-1"></i>
                    New Application
                  </a>
                </div>
                <div class="col-md-4">
                  <a routerLink="/disbursements/create" class="btn btn-outline-info w-100 py-3">
                    <i class="bi bi-cash-stack d-block fs-4 mb-1"></i>
                    New Disbursement
                  </a>
                </div>
                <div class="col-md-4">
                  <a routerLink="/repayments/create" class="btn btn-outline-warning w-100 py-3">
                    <i class="bi bi-receipt d-block fs-4 mb-1"></i>
                    Record Repayment
                  </a>
                </div>
                <div class="col-md-4">
                  <a routerLink="/reports/generate" class="btn btn-outline-secondary w-100 py-3">
                    <i class="bi bi-bar-chart-line d-block fs-4 mb-1"></i>
                    Generate Report
                  </a>
                </div>
                <div class="col-md-4">
                  <a routerLink="/products/create" class="btn btn-outline-dark w-100 py-3">
                    <i class="bi bi-box-seam d-block fs-4 mb-1"></i>
                    New Product
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="card shadow-sm border-0 h-100">
            <div class="card-header bg-white fw-semibold border-bottom">
              <i class="bi bi-info-circle me-2"></i>System Overview
            </div>
            <div class="card-body">
              <ul class="list-group list-group-flush">
                <li class="list-group-item d-flex justify-content-between px-0">
                  <span class="text-muted">Microservices</span>
                  <span class="badge bg-primary rounded-pill">9</span>
                </li>
                <li class="list-group-item d-flex justify-content-between px-0">
                  <span class="text-muted">API Endpoints</span>
                  <span class="badge bg-success rounded-pill">50</span>
                </li>
                <li class="list-group-item d-flex justify-content-between px-0">
                  <span class="text-muted">Gateway Port</span>
                  <span class="badge bg-info rounded-pill">8069</span>
                </li>
                <li class="list-group-item d-flex justify-content-between px-0">
                  <span class="text-muted">Auth Method</span>
                  <span class="badge bg-secondary rounded-pill">JWT</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  private readonly reportService = inject(ReportService);
  readonly kpis = signal<KpiCard[]>([
    { label: 'Total Reports', value: '—', icon: 'bi-bar-chart-line', color: '#0d6efd' },
    { label: 'Active Services', value: '9', icon: 'bi-hdd-stack', color: '#198754' },
    { label: 'API Endpoints', value: '50', icon: 'bi-diagram-3', color: '#6f42c1' },
    { label: 'User Roles', value: '6', icon: 'bi-shield-check', color: '#fd7e14' }
  ]);

  ngOnInit(): void {
    this.reportService.getSummary().subscribe({
      next: (res) => {
        if (res.data) {
          this.kpis.update(cards => {
            const updated = [...cards];
            updated[0] = { ...updated[0], value: String(res.data.totalReports) };
            return updated;
          });
        }
      }
    });
  }
}
