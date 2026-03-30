import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LoanApplicationService } from '../../../core/services/loan-application.service';
import { LoanApplicationResponse, ApplicationStatus } from '../../../core/models/customer.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-loan-app-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container-fluid">
      @if (app(); as a) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">Application #{{ a.applicationId }}</h2>
          <a class="btn btn-outline-secondary btn-sm" routerLink="/loan-applications"><i class="bi bi-arrow-left me-1"></i>Back</a>
        </div>
        <div class="row g-4">
          <div class="col-lg-6">
            <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold">Details</div>
              <div class="card-body">
                <dl class="row mb-0">
                  <dt class="col-sm-5 text-muted">Customer ID</dt><dd class="col-sm-7">{{ a.customerId }}</dd>
                  <dt class="col-sm-5 text-muted">Product ID</dt><dd class="col-sm-7">{{ a.productId }}</dd>
                  <dt class="col-sm-5 text-muted">Requested Amount</dt><dd class="col-sm-7 fw-semibold">₹{{ a.requestedAmount }}</dd>
                  <dt class="col-sm-5 text-muted">Tenure</dt><dd class="col-sm-7">{{ a.tenureMonths }} months</dd>
                  <dt class="col-sm-5 text-muted">Application Date</dt><dd class="col-sm-7">{{ a.applicationDate }}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold">Status</div>
              <div class="card-body">
                <span class="badge fs-6 mb-3" [class.bg-secondary]="a.status==='DRAFT'" [class.bg-primary]="a.status==='SUBMITTED'" [class.bg-info]="a.status==='UNDER_REVIEW'" [class.bg-success]="a.status==='APPROVED'" [class.bg-danger]="a.status==='REJECTED'">{{ a.status }}</span>
                <div class="btn-group btn-group-sm d-block">
                  @for (s of statuses; track s) {
                    <button class="btn btn-outline-primary mb-1" [class.active]="a.status === s" (click)="updateStatus(a.applicationId, s)">{{ s }}</button>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class LoanAppDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly svc = inject(LoanApplicationService);
  private readonly toast = inject(ToastService);
  readonly app = signal<LoanApplicationResponse | null>(null);
  readonly statuses = Object.values(ApplicationStatus);
  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.svc.getById(id).subscribe(res => this.app.set(res.data));
  }
  updateStatus(id: number, status: ApplicationStatus): void {
    this.svc.updateStatus(id, status).subscribe(res => { this.app.set(res.data); this.toast.success('Status updated'); });
  }
}
