import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DelinquencyService } from '../../../core/services/delinquency.service';
import { DelinquencyResponse } from '../../../core/models/collections.model';

@Component({
  selector: 'app-delinquency-detail', standalone: true, imports: [RouterLink],
  template: `
    <div class="container-fluid">
      @if (item(); as d) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">Delinquency #{{ d.delinquencyId }}</h2>
          <a class="btn btn-outline-secondary btn-sm" routerLink="/delinquency"><i class="bi bi-arrow-left me-1"></i>Back</a>
        </div>
        <div class="card shadow-sm border-0"><div class="card-body">
          <dl class="row mb-0">
            <dt class="col-sm-4 text-muted">Account</dt><dd class="col-sm-8">{{ d.loanAccountId }}</dd>
            <dt class="col-sm-4 text-muted">Days Past Due</dt><dd class="col-sm-8 fw-semibold">{{ d.daysPastDue }}</dd>
            <dt class="col-sm-4 text-muted">Bucket</dt><dd class="col-sm-8"><span class="badge bg-dark">{{ d.bucket }}</span></dd>
            <dt class="col-sm-4 text-muted">Status</dt><dd class="col-sm-8"><span class="badge" [class.bg-danger]="d.status==='ACTIVE'" [class.bg-success]="d.status==='RESOLVED'">{{ d.status }}</span></dd>
            <dt class="col-sm-4 text-muted">Recorded</dt><dd class="col-sm-8">{{ d.recordedDate }}</dd>
          </dl>
        </div></div>
      }
    </div>
  `
})
export class DelinquencyDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute); private readonly svc = inject(DelinquencyService);
  readonly item = signal<DelinquencyResponse | null>(null);
  ngOnInit(): void { this.svc.getById(+this.route.snapshot.paramMap.get('id')!).subscribe(r => this.item.set(r.data)); }
}
