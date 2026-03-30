import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UnderwritingDecisionService } from '../../../core/services/underwriting-decision.service';
import { UnderwritingDecisionResponse } from '../../../core/models/underwriting.model';

@Component({
  selector: 'app-decision-detail', standalone: true, imports: [RouterLink],
  template: `
    <div class="container-fluid">
      @if (item(); as d) {
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 fw-bold mb-0">Decision #{{ d.decisionId }}</h2>
          <a class="btn btn-outline-secondary btn-sm" routerLink="/underwriting-decisions"><i class="bi bi-arrow-left me-1"></i>Back</a>
        </div>
        <div class="card shadow-sm border-0"><div class="card-body">
          <dl class="row mb-0">
            <dt class="col-sm-3 text-muted">Application</dt><dd class="col-sm-9">{{ d.applicationId }}</dd>
            <dt class="col-sm-3 text-muted">Underwriter</dt><dd class="col-sm-9">{{ d.underwriterId }}</dd>
            <dt class="col-sm-3 text-muted">Decision</dt><dd class="col-sm-9"><span class="badge fs-6" [class.bg-success]="d.decision==='APPROVE'" [class.bg-danger]="d.decision==='REJECT'" [class.bg-warning]="d.decision==='CONDITIONAL'">{{ d.decision }}</span></dd>
            <dt class="col-sm-3 text-muted">Remarks</dt><dd class="col-sm-9">{{ d.remarks }}</dd>
            <dt class="col-sm-3 text-muted">Date</dt><dd class="col-sm-9">{{ d.decisionDate }}</dd>
          </dl>
        </div></div>
      }
    </div>
  `
})
export class DecisionDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute); private readonly svc = inject(UnderwritingDecisionService);
  readonly item = signal<UnderwritingDecisionResponse | null>(null);
  ngOnInit(): void { this.svc.getById(+this.route.snapshot.paramMap.get('id')!).subscribe(r => this.item.set(r.data)); }
}
