import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { RepaymentScheduleResponse, InstallmentStatus } from '../models/disbursement.model';

@Injectable({ providedIn: 'root' })
export class RepaymentScheduleService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/repayment-schedules`;

  getByLoanAccountId(accountId: number): Observable<ApiResponse<RepaymentScheduleResponse[]>> {
    return this.http.get<ApiResponse<RepaymentScheduleResponse[]>>(`${this.base}/account/${accountId}`);
  }

  updateStatus(id: number, status: InstallmentStatus): Observable<ApiResponse<RepaymentScheduleResponse>> {
    return this.http.patch<ApiResponse<RepaymentScheduleResponse>>(`${this.base}/${id}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
