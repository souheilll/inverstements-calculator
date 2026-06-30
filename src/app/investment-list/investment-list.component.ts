import { Component, inject } from '@angular/core';
import { Investment, InvestmentsService } from '../user-inputs/investments.service';

@Component({
  selector: 'app-investment-list',
  templateUrl: './investment-list.component.html',
  styleUrl: './investment-list.component.css'
})
export class InvestmentListComponent {
  private investmentService=inject(InvestmentsService)

get userInvestments():Investment[]{
  return this.investmentService.annualData
}
 
}
