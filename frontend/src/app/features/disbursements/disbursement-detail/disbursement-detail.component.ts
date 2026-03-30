import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DisbursementService } from '../../../core/services/disbursement.service';
import { DisbursementResponse, DisbursementStatus } from '../../../core/models/disbursement.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-disbursement-detail', standalone: true, imports: [RouterLink],
  template: `
    <div class="container-fluid">
      @if (item(); as d) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">Disbursement #{{ d.disbursementId }}</h2>
          <a class="btn btn-outline-secondary btn-sm" routerLink="/disbursements"><i class="bi bi-arrow-left me-1"></i>Back</a>
        </div>
        <div class="row g-4">
          <div class="col-lg-6"><div class="card shadow-sm border-0"><div class="card-body">
            <dl class="row mb-0">
              <dt class="col-sm-4 text-muted">Application</dt><dd class="col-sm-8">{{ d.applicationId }}</dd>
              <dt class="col-sm-4 text-muted">Amount</dt><dd class="col-sm-8 fw-semibold">₹{{ d.amount }}</dd>
              <dt class="col-sm-4 text-muted">Date</dt><dd class="col-sm-8">{{ d.disbursementDate }}</dd>
            </dl>
          </div></div></div>
          <div class="col-lg-6"><div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold">Status</div><div class="card-body">
            <span class="badge fs-6 mb-3" [class.bg-warning]="d.status==='PENDING'" [class.bg-success]="d.status==='PROCESSED'" [class.bg-danger]="d.status==='FAILED'">{{ d.status }}</span>
            <div class="btn-group btn-group-sm d-block">
              @for (s of statuses; track s) { <button class="btn btn-outline-primary mb-1" [class.active]="d.status===s" (click)="updateStatus(d.disbursementId, s)">{{ s }}</button> }
            </div>
          </div></div></div>
        </div>
      }
    </div>
  `
})
export class DisbursementDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute); private readonly svc = inject(DisbursementService); private readonly toast = inject(ToastService);
  readonly item = signal<DisbursementResponse | null>(null);
  readonly statuses = Object.values(DisbursementStatus);
  ngOnInit(): void { this.svc.getById(+this.route.snapshot.paramMap.get('id')!).subscribe(r => this.item.set(r.data)); }
  updateStatus(id: number, status: DisbursementStatus): void {
    this.svc.updateStatus(id, status).subscribe(r => { this.item.set(r.data); this.toast.success('Status updated'); });
  }
}
