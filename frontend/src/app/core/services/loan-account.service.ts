import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Page } from '../models/api-response.model';
import { LoanAccountRequest, LoanAccountResponse, LoanAccountStatus } from '../models/servicing.model';

@Injectable({ providedIn: 'root' })
export class LoanAccountService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/loan-accounts`;

  create(payload: LoanAccountRequest): Observable<ApiResponse<LoanAccountResponse>> {
    return this.http.post<ApiResponse<LoanAccountResponse>>(this.base, payload);
  }

  list(page: number, size: number): Observable<ApiResponse<Page<LoanAccountResponse>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<Page<LoanAccountResponse>>>(this.base, { params });
  }

  getById(id: number): Observable<ApiResponse<LoanAccountResponse>> {
    return this.http.get<ApiResponse<LoanAccountResponse>>(`${this.base}/${id}`);
  }

  updateStatus(id: number, status: LoanAccountStatus): Observable<ApiResponse<LoanAccountResponse>> {
    return this.http.patch<ApiResponse<LoanAccountResponse>>(`${this.base}/${id}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
