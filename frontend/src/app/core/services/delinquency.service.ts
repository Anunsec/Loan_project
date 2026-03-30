import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Page } from '../models/api-response.model';
import { DelinquencyRequest, DelinquencyResponse, DelinquencyPatch, DelinquencyBucket } from '../models/collections.model';

@Injectable({ providedIn: 'root' })
export class DelinquencyService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/delinquency`;

  create(payload: DelinquencyRequest): Observable<ApiResponse<DelinquencyResponse>> {
    return this.http.post<ApiResponse<DelinquencyResponse>>(this.base, payload);
  }

  getAll(): Observable<ApiResponse<DelinquencyResponse[]>> {
    return this.http.get<ApiResponse<DelinquencyResponse[]>>(this.base);
  }

  getById(id: number): Observable<ApiResponse<DelinquencyResponse>> {
    return this.http.get<ApiResponse<DelinquencyResponse>>(`${this.base}/${id}`);
  }

  getByAccountId(accountId: number): Observable<ApiResponse<DelinquencyResponse[]>> {
    return this.http.get<ApiResponse<DelinquencyResponse[]>>(`${this.base}/account/${accountId}`);
  }

  getByBucket(bucket: DelinquencyBucket): Observable<ApiResponse<DelinquencyResponse[]>> {
    return this.http.get<ApiResponse<DelinquencyResponse[]>>(`${this.base}/bucket/${bucket}`);
  }

  patch(id: number, payload: DelinquencyPatch): Observable<ApiResponse<DelinquencyResponse>> {
    return this.http.patch<ApiResponse<DelinquencyResponse>>(`${this.base}/${id}`, payload);
  }

  resolve(id: number): Observable<ApiResponse<DelinquencyResponse>> {
    return this.http.patch<ApiResponse<DelinquencyResponse>>(`${this.base}/${id}/resolve`, {});
  }
}
