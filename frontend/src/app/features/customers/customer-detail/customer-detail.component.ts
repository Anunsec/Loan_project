import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CustomerService } from '../../../core/services/customer.service';
import { CustomerResponse, KycStatus } from '../../../core/models/customer.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-customer-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container-fluid">
      @if (customer(); as c) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">Customer #{{ c.customerId }}</h2>
          <div class="btn-group">
            <a class="btn btn-outline-warning btn-sm" [routerLink]="['/customers/edit', c.customerId]"><i class="bi bi-pencil me-1"></i>Edit</a>
            <a class="btn btn-outline-secondary btn-sm" routerLink="/customers"><i class="bi bi-arrow-left me-1"></i>Back</a>
          </div>
        </div>
        <div class="row g-4">
          <div class="col-lg-6">
            <div class="card shadow-sm border-0">
              <div class="card-header bg-white fw-semibold">Customer Details</div>
              <div class="card-body">
                <dl class="row mb-0">
                  <dt class="col-sm-4 text-muted">Name</dt><dd class="col-sm-8 fw-semibold">{{ c.name }}</dd>
                  <dt class="col-sm-4 text-muted">Date of Birth</dt><dd class="col-sm-8">{{ c.dob }}</dd>
                  <dt class="col-sm-4 text-muted">Contact</dt><dd class="col-sm-8">{{ c.contactInfo }}</dd>
                  <dt class="col-sm-4 text-muted">Segment</dt><dd class="col-sm-8"><span class="badge bg-info">{{ c.segment }}</span></dd>
                  <dt class="col-sm-4 text-muted">Status</dt><dd class="col-sm-8"><span class="badge" [class.bg-success]="c.status === 'ACTIVE'" [class.bg-secondary]="c.status === 'INACTIVE'">{{ c.status }}</span></dd>
                </dl>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="card shadow-sm border-0">
              <div class="card-header bg-white fw-semibold">KYC Status</div>
              <div class="card-body">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span class="badge fs-6" [class.bg-success]="c.kycStatus === 'VERIFIED'" [class.bg-warning]="c.kycStatus === 'PENDING'" [class.bg-danger]="c.kycStatus === 'REJECTED'">{{ c.kycStatus }}</span>
                </div>
                <div class="btn-group btn-group-sm">
                  @for (s of kycStatuses; track s) {
                    <button class="btn btn-outline-primary" [class.active]="c.kycStatus === s" (click)="updateKyc(c.customerId, s)">{{ s }}</button>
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
export class CustomerDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly svc = inject(CustomerService);
  private readonly toast = inject(ToastService);

  readonly customer = signal<CustomerResponse | null>(null);
  readonly kycStatuses = Object.values(KycStatus);

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.svc.getById(id).subscribe(res => this.customer.set(res.data));
  }

  updateKyc(id: number, status: KycStatus): void {
    this.svc.updateKycStatus(id, status).subscribe(res => {
      this.customer.set(res.data);
      this.toast.success('KYC status updated');
    });
  }
}
