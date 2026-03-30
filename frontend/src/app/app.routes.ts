import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { authGuard } from './core/auth/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'auth',
    children: [
      { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) }
    ]
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      // ── Customer Service ──
      { path: 'customers', loadComponent: () => import('./features/customers/customer-list/customer-list.component').then(m => m.CustomerListComponent) },
      { path: 'customers/create', loadComponent: () => import('./features/customers/customer-form/customer-form.component').then(m => m.CustomerFormComponent) },
      { path: 'customers/edit/:id', loadComponent: () => import('./features/customers/customer-form/customer-form.component').then(m => m.CustomerFormComponent) },
      { path: 'customers/:id', loadComponent: () => import('./features/customers/customer-detail/customer-detail.component').then(m => m.CustomerDetailComponent) },
      // ── Loan Applications ──
      { path: 'loan-applications', loadComponent: () => import('./features/loan-applications/loan-app-list/loan-app-list.component').then(m => m.LoanAppListComponent) },
      { path: 'loan-applications/create', loadComponent: () => import('./features/loan-applications/loan-app-form/loan-app-form.component').then(m => m.LoanAppFormComponent) },
      { path: 'loan-applications/edit/:id', loadComponent: () => import('./features/loan-applications/loan-app-form/loan-app-form.component').then(m => m.LoanAppFormComponent) },
      { path: 'loan-applications/:id', loadComponent: () => import('./features/loan-applications/loan-app-detail/loan-app-detail.component').then(m => m.LoanAppDetailComponent) },
      // ── Documents ──
      { path: 'documents', loadComponent: () => import('./features/documents/document-list/document-list.component').then(m => m.DocumentListComponent) },
      { path: 'documents/upload', loadComponent: () => import('./features/documents/document-form/document-form.component').then(m => m.DocumentFormComponent) },
      // ── Products ──
      { path: 'products', loadComponent: () => import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent) },
      { path: 'products/create', loadComponent: () => import('./features/products/product-form/product-form.component').then(m => m.ProductFormComponent) },
      { path: 'products/edit/:id', loadComponent: () => import('./features/products/product-form/product-form.component').then(m => m.ProductFormComponent) },
      { path: 'products/:id', loadComponent: () => import('./features/products/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },
      // ── Eligibility Rules ──
      { path: 'eligibility-rules', loadComponent: () => import('./features/eligibility-rules/rule-list/rule-list.component').then(m => m.RuleListComponent) },
      { path: 'eligibility-rules/create', loadComponent: () => import('./features/eligibility-rules/rule-form/rule-form.component').then(m => m.RuleFormComponent) },
      { path: 'eligibility-rules/edit/:id', loadComponent: () => import('./features/eligibility-rules/rule-form/rule-form.component').then(m => m.RuleFormComponent) },
      // ── Credit Scores ──
      { path: 'credit-scores', loadComponent: () => import('./features/credit-scores/credit-score-list/credit-score-list.component').then(m => m.CreditScoreListComponent) },
      { path: 'credit-scores/create', loadComponent: () => import('./features/credit-scores/credit-score-form/credit-score-form.component').then(m => m.CreditScoreFormComponent) },
      // ── Underwriting Decisions ──
      { path: 'underwriting-decisions', loadComponent: () => import('./features/underwriting-decisions/decision-list/decision-list.component').then(m => m.DecisionListComponent) },
      { path: 'underwriting-decisions/create', loadComponent: () => import('./features/underwriting-decisions/decision-form/decision-form.component').then(m => m.DecisionFormComponent) },
      { path: 'underwriting-decisions/:id', loadComponent: () => import('./features/underwriting-decisions/decision-detail/decision-detail.component').then(m => m.DecisionDetailComponent) },
      // ── Disbursements ──
      { path: 'disbursements', loadComponent: () => import('./features/disbursements/disbursement-list/disbursement-list.component').then(m => m.DisbursementListComponent) },
      { path: 'disbursements/create', loadComponent: () => import('./features/disbursements/disbursement-form/disbursement-form.component').then(m => m.DisbursementFormComponent) },
      { path: 'disbursements/:id', loadComponent: () => import('./features/disbursements/disbursement-detail/disbursement-detail.component').then(m => m.DisbursementDetailComponent) },
      // ── Repayment Schedules ──
      { path: 'repayment-schedules', loadComponent: () => import('./features/repayment-schedules/schedule-list/schedule-list.component').then(m => m.ScheduleListComponent) },
      // ── Loan Accounts ──
      { path: 'loan-accounts', loadComponent: () => import('./features/loan-accounts/account-list/account-list.component').then(m => m.AccountListComponent) },
      { path: 'loan-accounts/create', loadComponent: () => import('./features/loan-accounts/account-form/account-form.component').then(m => m.AccountFormComponent) },
      { path: 'loan-accounts/:id', loadComponent: () => import('./features/loan-accounts/account-detail/account-detail.component').then(m => m.AccountDetailComponent) },
      // ── Repayments ──
      { path: 'repayments', loadComponent: () => import('./features/repayments/repayment-list/repayment-list.component').then(m => m.RepaymentListComponent) },
      { path: 'repayments/create', loadComponent: () => import('./features/repayments/repayment-form/repayment-form.component').then(m => m.RepaymentFormComponent) },
      // ── Delinquency ──
      { path: 'delinquency', loadComponent: () => import('./features/delinquency/delinquency-list/delinquency-list.component').then(m => m.DelinquencyListComponent) },
      { path: 'delinquency/create', loadComponent: () => import('./features/delinquency/delinquency-form/delinquency-form.component').then(m => m.DelinquencyFormComponent) },
      { path: 'delinquency/:id', loadComponent: () => import('./features/delinquency/delinquency-detail/delinquency-detail.component').then(m => m.DelinquencyDetailComponent) },
      // ── Collection Actions ──
      { path: 'collection-actions', loadComponent: () => import('./features/collection-actions/action-list/action-list.component').then(m => m.ActionListComponent) },
      { path: 'collection-actions/create', loadComponent: () => import('./features/collection-actions/action-form/action-form.component').then(m => m.ActionFormComponent) },
      // ── Notifications ──
      { path: 'notifications', loadComponent: () => import('./features/notifications/notification-list/notification-list.component').then(m => m.NotificationListComponent) },
      // ── Reports ──
      { path: 'reports', loadComponent: () => import('./features/reports/report-list/report-list.component').then(m => m.ReportListComponent) },
      { path: 'reports/generate', loadComponent: () => import('./features/reports/report-form/report-form.component').then(m => m.ReportFormComponent) },
      { path: 'reports/:id', loadComponent: () => import('./features/reports/report-detail/report-detail.component').then(m => m.ReportDetailComponent) },
      // ── Users (Admin) ──
      { path: 'users', loadComponent: () => import('./features/users/user-list/user-list.component').then(m => m.UserListComponent) },
      { path: 'users/create', loadComponent: () => import('./features/users/user-form/user-form.component').then(m => m.UserFormComponent) },
      { path: 'users/edit/:id', loadComponent: () => import('./features/users/user-form/user-form.component').then(m => m.UserFormComponent) },
      // ── Audit Logs ──
      { path: 'audit-logs', loadComponent: () => import('./features/audit-logs/audit-log-list/audit-log-list.component').then(m => m.AuditLogListComponent) }
    ]
  },
  {
    path: '403',
    loadComponent: () => import('./shared/components/forbidden/forbidden.component').then(m => m.ForbiddenComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
