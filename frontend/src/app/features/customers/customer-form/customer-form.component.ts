import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CustomerService } from '../../../core/services/customer.service';
import { ToastService } from '../../../shared/services/toast.service';
import { CustomerSegment } from '../../../core/models/customer.model';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card shadow-sm border-0">
            <div class="card-header bg-white border-bottom">
              <h5 class="mb-0 fw-semibold">{{ isEdit() ? 'Edit' : 'Create' }} Customer</h5>
            </div>
            <div class="card-body">
              <form [formGroup]="form" (ngSubmit)="onSubmit()">
                <div class="row g-3">
                  <div class="col-md-6">
                    <div class="form-floating">
                      <input formControlName="name" type="text" class="form-control" id="name" placeholder="Name"
                             [class.is-invalid]="form.controls.name.touched && form.controls.name.invalid">
                      <label for="name">Full Name</label>
                      <div class="invalid-feedback">Name is required</div>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-floating">
                      <input formControlName="dob" type="date" class="form-control" id="dob" placeholder="DOB"
                             [class.is-invalid]="form.controls.dob.touched && form.controls.dob.invalid">
                      <label for="dob">Date of Birth</label>
                      <div class="invalid-feedback">Date of birth is required</div>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-floating">
                      <input formControlName="contactInfo" type="text" class="form-control" id="contact" placeholder="Contact">
                      <label for="contact">Contact Info</label>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-floating">
                      <select formControlName="segment" class="form-select" id="segment">
                        @for (s of segments; track s) { <option [value]="s">{{ s }}</option> }
                      </select>
                      <label for="segment">Segment</label>
                    </div>
                  </div>
                </div>
                <div class="d-flex justify-content-end gap-2 mt-4">
                  <a class="btn btn-outline-secondary" routerLink="/customers">Cancel</a>
                  <button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">
                    @if (loading()) { <span class="spinner-border spinner-border-sm me-2"></span> }
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CustomerFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly svc = inject(CustomerService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly isEdit = signal(false);
  readonly loading = signal(false);
  readonly segments = Object.values(CustomerSegment);
  private editId = 0;

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    dob: ['', Validators.required],
    contactInfo: [''],
    segment: [CustomerSegment.RETAIL as CustomerSegment, Validators.required]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit.set(true);
      this.editId = +id;
      this.svc.getById(this.editId).subscribe(res => {
        this.form.patchValue(res.data);
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    const payload = this.form.getRawValue();
    const obs = this.isEdit() ? this.svc.update(this.editId, payload) : this.svc.create(payload);
    obs.subscribe({
      next: () => {
        this.toast.success(this.isEdit() ? 'Customer updated' : 'Customer created');
        this.router.navigate(['/customers']);
      },
      error: () => this.loading.set(false)
    });
  }
}
