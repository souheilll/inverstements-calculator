import { Component, inject, OnInit } from '@angular/core';
import { Investment, InvestmentsService } from '../user-inputs/investments.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investment-list',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investment-list.component.html',
  styleUrl: './investment-list.component.css'
})
export class InvestmentListComponent implements OnInit {
  private investmentService=inject(InvestmentsService)
  userInvestments:Investment[]=this.investmentService.annualData


  ngOnInit(): void {
  }
}
