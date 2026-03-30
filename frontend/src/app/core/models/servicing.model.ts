// ── Servicing Enums ──
export enum LoanAccountStatus {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  NPA = 'NPA'
}

export enum RepaymentMode {
  CASH = 'CASH',
  ONLINE = 'ONLINE',
  TRANSFER = 'TRANSFER'
}

export enum RepaymentStatus {
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  PENDING = 'PENDING'
}

// ── Loan Account DTOs ──
export interface LoanAccountRequest {
  applicationId: number;
  sanctionedAmount: number;
  interestRate: number;
  tenureMonths: number;
  startDate: string;
}

export interface LoanAccountResponse {
  loanAccountId: number;
  applicationId: number;
  sanctionedAmount: number;
  interestRate: number;
  tenureMonths: number;
  startDate: string;
  status: LoanAccountStatus;
  createdAt: string;
  updatedAt: string;
}

// ── Repayment DTOs ──
export interface RepaymentRequest {
  loanAccountId: number;
  paidDate: string;
  amount: number;
  mode: RepaymentMode;
}

export interface RepaymentResponse {
  repaymentId: number;
  loanAccountId: number;
  paidDate: string;
  amount: number;
  mode: RepaymentMode;
  status: RepaymentStatus;
}
