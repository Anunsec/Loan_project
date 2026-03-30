import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Page } from '../models/api-response.model';
import { CollectionActionRequest, CollectionActionResponse } from '../models/collections.model';

@Injectable({ providedIn: 'root' })
export class CollectionActionService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/collection-actions`;

  create(payload: CollectionActionRequest): Observable<ApiResponse<CollectionActionResponse>> {
    return this.http.post<ApiResponse<CollectionActionResponse>>(this.base, payload);
  }

  getByAccountId(accountId: number): Observable<ApiResponse<CollectionActionResponse[]>> {
    return this.http.get<ApiResponse<CollectionActionResponse[]>>(`${this.base}/account/${accountId}`);
  }

  getAll(page: number, size: number): Observable<ApiResponse<Page<CollectionActionResponse>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<Page<CollectionActionResponse>>>(this.base, { params });
  }
}
