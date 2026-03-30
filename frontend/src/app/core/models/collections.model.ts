// ── Collections Enums ──
export enum ActionType {
  CALL = 'CALL',
  VISIT = 'VISIT',
  EMAIL = 'EMAIL'
}

export enum DelinquencyBucket {
  BUCKET_0_30 = 'BUCKET_0_30',
  BUCKET_31_60 = 'BUCKET_31_60',
  BUCKET_61_90 = 'BUCKET_61_90',
  BUCKET_90_PLUS = 'BUCKET_90_PLUS'
}

export enum DelinquencyStatus {
  ACTIVE = 'ACTIVE',
  RESOLVED = 'RESOLVED'
}

// ── Collection Action DTOs ──
export interface CollectionActionRequest {
  loanAccountId: number;
  actionType: ActionType;
  notes: string;
  actionDate: string;
  performedBy: string;
}

export interface CollectionActionResponse {
  actionId: number;
  loanAccountId: number;
  actionType: ActionType;
  notes: string;
  actionDate: string;
  performedBy: string;
}

// ── Delinquency DTOs ──
export interface DelinquencyRequest {
  loanAccountId: number;
  daysPastDue: number;
  bucket: DelinquencyBucket;
  recordedDate: string;
}

export interface DelinquencyResponse {
  delinquencyId: number;
  loanAccountId: number;
  daysPastDue: number;
  bucket: DelinquencyBucket;
  status: DelinquencyStatus;
  recordedDate: string;
}

export interface DelinquencyPatch {
  daysPastDue: number;
  bucket: DelinquencyBucket;
  status: DelinquencyStatus;
}
