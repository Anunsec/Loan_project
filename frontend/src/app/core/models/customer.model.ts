// ── Customer Enums ──
export enum KycStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export enum CustomerSegment {
  RETAIL = 'RETAIL',
  SME = 'SME'
}

export enum CustomerStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export enum ApplicationStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum DocumentStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

// ── Customer DTOs ──
export interface CustomerRequest {
  name: string;
  dob: string;
  contactInfo: string;
  segment: CustomerSegment;
}

export interface CustomerResponse {
  customerId: number;
  name: string;
  dob: string;
  contactInfo: string;
  kycStatus: KycStatus;
  segment: CustomerSegment;
  status: CustomerStatus;
  createdAt: string;
  updatedAt: string;
}

// ── Loan Application DTOs ──
export interface LoanApplicationRequest {
  customerId: number;
  productId: number;
  requestedAmount: number;
  tenureMonths: number;
}

export interface LoanApplicationResponse {
  applicationId: number;
  customerId: number;
  productId: number;
  requestedAmount: number;
  tenureMonths: number;
  applicationDate: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

// ── Document DTOs ──
export interface DocumentRequest {
  applicationId: number;
  documentType: string;
  fileUri: string;
}

export interface DocumentResponse {
  documentId: number;
  applicationId: number;
  documentType: string;
  fileUri: string;
  uploadedDate: string;
  status: DocumentStatus;
}
