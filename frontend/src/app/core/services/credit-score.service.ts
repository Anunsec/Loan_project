import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { CreditScoreRequest, CreditScoreResponse } from '../models/underwriting.model';

@Injectable({ providedIn: 'root' })
export class CreditScoreService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/credit-scores`;

  create(payload: CreditScoreRequest): Observable<ApiResponse<CreditScoreResponse>> {
    return this.http.post<ApiResponse<CreditScoreResponse>>(this.base, payload);
  }

  getByApplicationId(appId: number): Observable<ApiResponse<CreditScoreResponse[]>> {
    return this.http.get<ApiResponse<CreditScoreResponse[]>>(`${this.base}/application/${appId}`);
  }

  update(id: number, payload: CreditScoreRequest): Observable<ApiResponse<CreditScoreResponse>> {
    return this.http.put<ApiResponse<CreditScoreResponse>>(`${this.base}/${id}`, payload);
  }
}
