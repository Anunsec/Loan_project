import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { EligibilityRuleRequest, EligibilityRuleResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class EligibilityRuleService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/eligibility-rules`;

  create(payload: EligibilityRuleRequest): Observable<ApiResponse<EligibilityRuleResponse>> {
    return this.http.post<ApiResponse<EligibilityRuleResponse>>(this.base, payload);
  }

  getByProductId(productId: number): Observable<ApiResponse<EligibilityRuleResponse[]>> {
    return this.http.get<ApiResponse<EligibilityRuleResponse[]>>(`${this.base}/product/${productId}`);
  }

  update(id: number, payload: EligibilityRuleRequest): Observable<ApiResponse<EligibilityRuleResponse>> {
    return this.http.put<ApiResponse<EligibilityRuleResponse>>(`${this.base}/${id}`, payload);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/${id}`);
  }
}
