import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { DisbursementRequest, DisbursementResponse, DisbursementStatus, GenerateScheduleRequest, RepaymentScheduleResponse } from '../models/disbursement.model';

@Injectable({ providedIn: 'root' })
export class DisbursementService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/disbursements`;

  create(payload: DisbursementRequest): Observable<ApiResponse<DisbursementResponse>> {
    return this.http.post<ApiResponse<DisbursementResponse>>(this.base, payload);
  }

  getById(id: number): Observable<ApiResponse<DisbursementResponse>> {
    return this.http.get<ApiResponse<DisbursementResponse>>(`${this.base}/${id}`);
  }

  getByApplicationId(appId: number): Observable<ApiResponse<DisbursementResponse>> {
    return this.http.get<ApiResponse<DisbursementResponse>>(`${this.base}/application/${appId}`);
  }

  updateStatus(id: number, status: DisbursementStatus): Observable<ApiResponse<DisbursementResponse>> {
    return this.http.patch<ApiResponse<DisbursementResponse>>(`${this.base}/${id}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  generateSchedule(id: number, payload: GenerateScheduleRequest): Observable<ApiResponse<RepaymentScheduleResponse[]>> {
    return this.http.post<ApiResponse<RepaymentScheduleResponse[]>>(`${this.base}/${id}/generate-schedule`, payload);
  }
}
