import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Page } from '../models/api-response.model';
import { LoanProductRequest, LoanProductResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class LoanProductService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/products`;

  create(payload: LoanProductRequest): Observable<ApiResponse<LoanProductResponse>> {
    return this.http.post<ApiResponse<LoanProductResponse>>(this.base, payload);
  }

  list(page: number, size: number): Observable<ApiResponse<Page<LoanProductResponse>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<Page<LoanProductResponse>>>(this.base, { params });
  }

  getById(id: number): Observable<ApiResponse<LoanProductResponse>> {
    return this.http.get<ApiResponse<LoanProductResponse>>(`${this.base}/${id}`);
  }

  update(id: number, payload: LoanProductRequest): Observable<ApiResponse<LoanProductResponse>> {
    return this.http.put<ApiResponse<LoanProductResponse>>(`${this.base}/${id}`, payload);
  }

  deactivate(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/${id}`);
  }
}
