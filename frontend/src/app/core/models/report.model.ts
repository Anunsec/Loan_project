// ── Report DTOs ──
export interface GenerateReportRequest {
  scope: string;
}

export interface PortfolioReportResponse {
  reportId: number;
  scope: string;
  metrics: Record<string, unknown>;
  generatedDate: string;
}

export interface ReportSummary {
  totalReports: number;
  dashboardMetrics: Record<string, unknown>;
}
