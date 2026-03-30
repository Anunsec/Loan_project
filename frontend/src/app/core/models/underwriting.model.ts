// ── Underwriting Enums ──
export enum DecisionType {
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
  CONDITIONAL = 'CONDITIONAL'
}

// ── Credit Score DTOs ──
export interface CreditScoreRequest {
  applicationId: number;
  scoreValue: number;
  reportRef: string;
}

export interface CreditScoreResponse {
  scoreId: number;
  applicationId: number;
  scoreValue: number;
  reportRef: string;
  generatedDate: string;
}

// ── Underwriting Decision DTOs ──
export interface UnderwritingDecisionRequest {
  applicationId: number;
  underwriterId: number;
  decision: DecisionType;
  remarks: string;
}

export interface UnderwritingDecisionResponse {
  decisionId: number;
  applicationId: number;
  underwriterId: number;
  decision: DecisionType;
  remarks: string;
  decisionDate: string;
}
