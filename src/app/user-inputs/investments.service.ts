import { Injectable } from '@angular/core';
import { UserInputData } from './user-inputs.model';

@Injectable({
  providedIn: 'root'
})
export class InvestmentsService {
  annualData:Investment[]=[];
  constructor() { }


calculateInvestmentResults(data:UserInputData) {

  let investmentValue = data.initialInvestment;

  for (let i = 0; i < data.duration; i++) {
    const year = i + 1;
    const interestEarnedInYear = investmentValue * (data.expectedReturn / 100);
    investmentValue += interestEarnedInYear + data.annualInvestment;
    const totalInterest =
      investmentValue - data.annualInvestment * year - data.initialInvestment;
    this.annualData.push({
      year: year,
      interest: interestEarnedInYear,
      valueEndOfYear: investmentValue,
      annualInvestment: data.annualInvestment,
      totalInterest: totalInterest,
      totalAmountInvested: data.initialInvestment + data.annualInvestment * year,
    });
  }

  return this.annualData;

}
}

export interface Investment{
  year:number,
  interest:number,
  valueEndOfYear:number,
  annualInvestment:number,
  totalInterest:number,
  totalAmountInvested:number

}
