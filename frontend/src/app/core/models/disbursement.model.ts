// ── Disbursement Enums ──
export enum DisbursementStatus {
  PENDING = 'PENDING',
  PROCESSED = 'PROCESSED',
  FAILED = 'FAILED'
}

export enum InstallmentStatus {
  DUE = 'DUE',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE'
}

// ── Disbursement DTOs ──
export interface DisbursementRequest {
  applicationId: number;
  amount: number;
  disbursementDate: string;
}

export interface DisbursementResponse {
  disbursementId: number;
  applicationId: number;
  amount: number;
  disbursementDate: string;
  status: DisbursementStatus;
}

// ── Generate Schedule ──
export interface GenerateScheduleRequest {
  loanAccountId: number;
  annualInterestRate: number;
  tenureMonths: number;
}

// ── Repayment Schedule ──
export interface RepaymentScheduleResponse {
  scheduleId: number;
  loanAccountId: number;
  installmentNo: number;
  dueDate: string;
  principalComponent: number;
  interestComponent: number;
  totalAmount: number;
  status: InstallmentStatus;
}
