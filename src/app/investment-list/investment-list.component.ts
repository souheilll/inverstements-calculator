import { Component, inject } from '@angular/core';
import { Investment, InvestmentsService } from '../user-inputs/investments.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investment-list',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-list.component.html',
  styleUrl: './investment-list.component.css'
})
export class InvestmentListComponent {
  private investmentService=inject(InvestmentsService)

get userInvestments():Investment[]{
  return this.investmentService.annualData
}
 
}
