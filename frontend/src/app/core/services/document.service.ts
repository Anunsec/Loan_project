import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { DocumentRequest, DocumentResponse, DocumentStatus } from '../models/customer.model';

@Injectable({ providedIn: 'root' })
export class DocumentService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/documents`;

  upload(payload: DocumentRequest): Observable<ApiResponse<DocumentResponse>> {
    return this.http.post<ApiResponse<DocumentResponse>>(this.base, payload);
  }

  getByApplicationId(appId: number): Observable<ApiResponse<DocumentResponse[]>> {
    return this.http.get<ApiResponse<DocumentResponse[]>>(`${this.base}/application/${appId}`);
  }

  updateStatus(id: number, status: DocumentStatus): Observable<ApiResponse<DocumentResponse>> {
    return this.http.patch<ApiResponse<DocumentResponse>>(`${this.base}/${id}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
