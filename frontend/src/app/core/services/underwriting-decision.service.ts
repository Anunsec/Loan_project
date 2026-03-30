import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { UnderwritingDecisionRequest, UnderwritingDecisionResponse } from '../models/underwriting.model';

@Injectable({ providedIn: 'root' })
export class UnderwritingDecisionService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/underwriting/decisions`;

  record(payload: UnderwritingDecisionRequest): Observable<ApiResponse<UnderwritingDecisionResponse>> {
    return this.http.post<ApiResponse<UnderwritingDecisionResponse>>(this.base, payload);
  }

  getById(id: number): Observable<ApiResponse<UnderwritingDecisionResponse>> {
    return this.http.get<ApiResponse<UnderwritingDecisionResponse>>(`${this.base}/${id}`);
  }

  getByApplicationId(appId: number): Observable<ApiResponse<UnderwritingDecisionResponse[]>> {
    return this.http.get<ApiResponse<UnderwritingDecisionResponse[]>>(`${this.base}/application/${appId}`);
  }

  update(id: number, payload: UnderwritingDecisionRequest): Observable<ApiResponse<UnderwritingDecisionResponse>> {
    return this.http.put<ApiResponse<UnderwritingDecisionResponse>>(`${this.base}/${id}`, payload);
  }
}
