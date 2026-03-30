import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Page } from '../models/api-response.model';
import { GenerateReportRequest, PortfolioReportResponse, ReportSummary } from '../models/report.model';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiGateway}/api/reports`;

  generate(payload: GenerateReportRequest): Observable<ApiResponse<PortfolioReportResponse>> {
    return this.http.post<ApiResponse<PortfolioReportResponse>>(`${this.base}/generate`, payload);
  }

  getAll(page: number, size: number): Observable<ApiResponse<Page<PortfolioReportResponse>>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<Page<PortfolioReportResponse>>>(this.base, { params });
  }

  getSummary(): Observable<ApiResponse<ReportSummary>> {
    return this.http.get<ApiResponse<ReportSummary>>(`${this.base}/summary`);
  }

  getById(id: number): Observable<ApiResponse<PortfolioReportResponse>> {
    return this.http.get<ApiResponse<PortfolioReportResponse>>(`${this.base}/${id}`);
  }
}
