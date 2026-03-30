import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LoanAccountService } from '../../../core/services/loan-account.service';
import { LoanAccountResponse, LoanAccountStatus } from '../../../core/models/servicing.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-account-detail', standalone: true, imports: [RouterLink],
  template: `
    <div class="container-fluid">
      @if (item(); as a) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">Account #{{ a.loanAccountId }}</h2>
          <a class="btn btn-outline-secondary btn-sm" routerLink="/loan-accounts"><i class="bi bi-arrow-left me-1"></i>Back</a>
        </div>
        <div class="row g-4">
          <div class="col-lg-6"><div class="card shadow-sm border-0"><div class="card-body">
            <dl class="row mb-0">
              <dt class="col-sm-4 text-muted">Application</dt><dd class="col-sm-8">{{ a.applicationId }}</dd>
              <dt class="col-sm-4 text-muted">Amount</dt><dd class="col-sm-8 fw-semibold">₹{{ a.sanctionedAmount }}</dd>
              <dt class="col-sm-4 text-muted">Rate</dt><dd class="col-sm-8">{{ a.interestRate }}%</dd>
              <dt class="col-sm-4 text-muted">Tenure</dt><dd class="col-sm-8">{{ a.tenureMonths }} months</dd>
              <dt class="col-sm-4 text-muted">Start Date</dt><dd class="col-sm-8">{{ a.startDate }}</dd>
            </dl>
          </div></div></div>
          <div class="col-lg-6"><div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold">Status</div><div class="card-body">
            <span class="badge fs-6 mb-3" [class.bg-success]="a.status==='ACTIVE'" [class.bg-secondary]="a.status==='CLOSED'" [class.bg-danger]="a.status==='NPA'">{{ a.status }}</span>
            <div class="btn-group btn-group-sm d-block">
              @for (s of statuses; track s) { <button class="btn btn-outline-primary mb-1" [class.active]="a.status===s" (click)="updateStatus(a.loanAccountId, s)">{{ s }}</button> }
            </div>
          </div></div></div>
        </div>
      }
    </div>
  `
})
export class AccountDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute); private readonly svc = inject(LoanAccountService); private readonly toast = inject(ToastService);
  readonly item = signal<LoanAccountResponse | null>(null);
  readonly statuses = Object.values(LoanAccountStatus);
  ngOnInit(): void { this.svc.getById(+this.route.snapshot.paramMap.get('id')!).subscribe(r => this.item.set(r.data)); }
  updateStatus(id: number, status: LoanAccountStatus): void {
    this.svc.updateStatus(id, status).subscribe(r => { this.item.set(r.data); this.toast.success('Status updated'); });
  }
}
