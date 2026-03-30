import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Page } from '../models/api-response.model';
import { LoanApplicationRequest, LoanApplicationResponse, ApplicationStatus } from '../models/customer.model';

@Injectable({ providedIn: 'root' })
export class LoanApplicationService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/loan-applications`;

  submit(payload: LoanApplicationRequest): Observable<ApiResponse<LoanApplicationResponse>> {
    return this.http.post<ApiResponse<LoanApplicationResponse>>(this.base, payload);
  }

  list(page: number, size: number): Observable<ApiResponse<Page<LoanApplicationResponse>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<Page<LoanApplicationResponse>>>(this.base, { params });
  }

  getById(id: number): Observable<ApiResponse<LoanApplicationResponse>> {
    return this.http.get<ApiResponse<LoanApplicationResponse>>(`${this.base}/${id}`);
  }

  update(id: number, payload: LoanApplicationRequest): Observable<ApiResponse<LoanApplicationResponse>> {
    return this.http.put<ApiResponse<LoanApplicationResponse>>(`${this.base}/${id}`, payload);
  }

  updateStatus(id: number, status: ApplicationStatus): Observable<ApiResponse<LoanApplicationResponse>> {
    return this.http.patch<ApiResponse<LoanApplicationResponse>>(`${this.base}/${id}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  getByCustomerId(customerId: number): Observable<ApiResponse<LoanApplicationResponse[]>> {
    return this.http.get<ApiResponse<LoanApplicationResponse[]>>(`${this.base}/customer/${customerId}`);
  }
}
