import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { RepaymentRequest, RepaymentResponse } from '../models/servicing.model';

@Injectable({ providedIn: 'root' })
export class RepaymentService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/repayments`;

  record(payload: RepaymentRequest): Observable<ApiResponse<RepaymentResponse>> {
    return this.http.post<ApiResponse<RepaymentResponse>>(this.base, payload);
  }

  getByLoanAccountId(accountId: number): Observable<ApiResponse<RepaymentResponse[]>> {
    return this.http.get<ApiResponse<RepaymentResponse[]>>(`${this.base}/account/${accountId}`);
  }

  getById(id: number): Observable<ApiResponse<RepaymentResponse>> {
    return this.http.get<ApiResponse<RepaymentResponse>>(`${this.base}/${id}`);
  }
}
