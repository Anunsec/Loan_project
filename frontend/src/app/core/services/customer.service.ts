import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Page } from '../models/api-response.model';
import { CustomerRequest, CustomerResponse, KycStatus } from '../models/customer.model';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/customers`;

  create(payload: CustomerRequest): Observable<ApiResponse<CustomerResponse>> {
    return this.http.post<ApiResponse<CustomerResponse>>(this.base, payload);
  }

  list(page: number, size: number): Observable<ApiResponse<Page<CustomerResponse>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<Page<CustomerResponse>>>(this.base, { params });
  }

  getById(id: number): Observable<ApiResponse<CustomerResponse>> {
    return this.http.get<ApiResponse<CustomerResponse>>(`${this.base}/${id}`);
  }

  update(id: number, payload: CustomerRequest): Observable<ApiResponse<CustomerResponse>> {
    return this.http.put<ApiResponse<CustomerResponse>>(`${this.base}/${id}`, payload);
  }

  updateKycStatus(id: number, status: KycStatus): Observable<ApiResponse<CustomerResponse>> {
    return this.http.patch<ApiResponse<CustomerResponse>>(`${this.base}/${id}/kyc-status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
