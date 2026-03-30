// ── Product Enums ──
export enum ProductStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

// ── Loan Product DTOs ──
export interface LoanProductRequest {
  name: string;
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  minTenure: number;
  maxTenure: number;
}

export interface LoanProductResponse {
  productId: number;
  name: string;
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  minTenure: number;
  maxTenure: number;
  status: ProductStatus;
}

// ── Eligibility Rule DTOs ──
export interface EligibilityRuleRequest {
  productId: number;
  ruleExpression: string;
  status: ProductStatus;
}

export interface EligibilityRuleResponse {
  ruleId: number;
  productId: number;
  ruleExpression: string;
  status: ProductStatus;
}
