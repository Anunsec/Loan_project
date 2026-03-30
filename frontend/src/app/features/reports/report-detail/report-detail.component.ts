import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReportService } from '../../../core/services/report.service';
import { PortfolioReportResponse } from '../../../core/models/report.model';
import { JsonPipe, KeyValuePipe } from '@angular/common';

@Component({
  selector: 'app-report-detail', standalone: true, imports: [RouterLink, KeyValuePipe],
  template: `
    <div class="container-fluid">
      @if (item(); as r) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">Report #{{ r.reportId }}</h2>
          <a class="btn btn-outline-secondary btn-sm" routerLink="/reports"><i class="bi bi-arrow-left me-1"></i>Back</a>
        </div>
        <div class="row g-4">
          <div class="col-lg-4"><div class="card shadow-sm border-0"><div class="card-body">
            <dl class="row mb-0">
              <dt class="col-sm-4 text-muted">Scope</dt><dd class="col-sm-8 fw-semibold">{{ r.scope }}</dd>
              <dt class="col-sm-4 text-muted">Generated</dt><dd class="col-sm-8">{{ r.generatedDate }}</dd>
            </dl>
          </div></div></div>
          <div class="col-lg-8"><div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold">Metrics</div>
            <div class="card-body"><div class="table-responsive">
              <table class="table table-sm mb-0">
                <thead><tr><th>Metric</th><th>Value</th></tr></thead>
                <tbody>
                  @for (entry of r.metrics | keyvalue; track entry.key) {
                    <tr><td class="text-muted">{{ entry.key }}</td><td class="fw-semibold">{{ entry.value }}</td></tr>
                  }
                </tbody>
              </table>
            </div></div>
          </div></div>
        </div>
      }
    </div>
  `
})
export class ReportDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute); private readonly svc = inject(ReportService);
  readonly item = signal<PortfolioReportResponse | null>(null);
  ngOnInit(): void { this.svc.getById(+this.route.snapshot.paramMap.get('id')!).subscribe(r => this.item.set(r.data)); }
}
