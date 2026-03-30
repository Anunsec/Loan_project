import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthApiService } from '../../../core/services/auth-api.service';
import { ToastService } from '../../../shared/services/toast.service';
import { UserRole } from '../../../core/models/auth.model';

@Component({
  selector: 'app-user-form', standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="container-fluid"><div class="row justify-content-center"><div class="col-lg-8">
      <div class="card shadow-sm border-0"><div class="card-header bg-white fw-semibold border-bottom">{{ isEdit() ? 'Edit' : 'Create' }} User</div>
        <div class="card-body"><form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="row g-3">
            <div class="col-md-6"><div class="form-floating"><input formControlName="name" type="text" class="form-control" id="name" placeholder="Name"><label for="name">Full Name</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="email" type="email" class="form-control" id="email" placeholder="Email"><label for="email">Email</label></div></div>
            <div class="col-md-6"><div class="form-floating"><input formControlName="password" type="password" class="form-control" id="pwd" placeholder="Password"><label for="pwd">Password</label></div></div>
            <div class="col-md-3"><div class="form-floating"><input formControlName="phone" type="tel" class="form-control" id="phone" placeholder="Phone"><label for="phone">Phone</label></div></div>
            <div class="col-md-3"><div class="form-floating"><select formControlName="role" class="form-select" id="role">
              @for (r of roles; track r) { <option [value]="r">{{ r }}</option> }
            </select><label for="role">Role</label></div></div>
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4"><a class="btn btn-outline-secondary" routerLink="/users">Cancel</a><button type="submit" class="btn btn-primary px-4" [disabled]="form.invalid || loading()">Save</button></div>
        </form></div>
      </div>
    </div></div></div>
  `
})
export class UserFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder); private readonly svc = inject(AuthApiService);
  private readonly route = inject(ActivatedRoute); private readonly router = inject(Router); private readonly toast = inject(ToastService);
  readonly isEdit = signal(false); readonly loading = signal(false); private editId = 0;
  readonly roles = Object.values(UserRole);
  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required], email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]], phone: ['', Validators.required], role: [UserRole.CUSTOMER as UserRole, Validators.required]
  });
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) { this.isEdit.set(true); this.editId = +id; this.svc.getUserById(this.editId).subscribe(r => this.form.patchValue(r.data as never)); }
  }
  onSubmit(): void {
    if (this.form.invalid) return; this.loading.set(true);
    const obs = this.isEdit() ? this.svc.updateUser(this.editId, this.form.getRawValue()) : this.svc.register(this.form.getRawValue());
    obs.subscribe({ next: () => { this.toast.success('Saved'); this.router.navigate(['/users']); }, error: () => this.loading.set(false) });
  }
}
