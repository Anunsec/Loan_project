import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LoanProductService } from '../../../core/services/loan-product.service';
import { LoanProductResponse } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-detail', standalone: true, imports: [RouterLink],
  template: `
    <div class="container-fluid">
      @if (product(); as p) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">{{ p.name }}</h2>
          <div class="btn-group btn-group-sm">
            <a class="btn btn-outline-warning" [routerLink]="['/products/edit', p.productId]"><i class="bi bi-pencil me-1"></i>Edit</a>
            <a class="btn btn-outline-secondary" routerLink="/products"><i class="bi bi-arrow-left me-1"></i>Back</a>
          </div>
        </div>
        <div class="card shadow-sm border-0">
          <div class="card-body">
            <dl class="row mb-0">
              <dt class="col-sm-3 text-muted">Product ID</dt><dd class="col-sm-9">{{ p.productId }}</dd>
              <dt class="col-sm-3 text-muted">Interest Rate</dt><dd class="col-sm-9">{{ p.interestRate }}%</dd>
              <dt class="col-sm-3 text-muted">Amount Range</dt><dd class="col-sm-9">₹{{ p.minAmount }} — ₹{{ p.maxAmount }}</dd>
              <dt class="col-sm-3 text-muted">Tenure Range</dt><dd class="col-sm-9">{{ p.minTenure }} — {{ p.maxTenure }} months</dd>
              <dt class="col-sm-3 text-muted">Status</dt><dd class="col-sm-9"><span class="badge" [class.bg-success]="p.status==='ACTIVE'" [class.bg-secondary]="p.status==='INACTIVE'">{{ p.status }}</span></dd>
            </dl>
          </div>
        </div>
      }
    </div>
  `
})
export class ProductDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly svc = inject(LoanProductService);
  readonly product = signal<LoanProductResponse | null>(null);
  ngOnInit(): void { this.svc.getById(+this.route.snapshot.paramMap.get('id')!).subscribe(r => this.product.set(r.data)); }
}
