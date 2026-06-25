import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentsService } from './investments.service';
@Component({
  selector: 'app-user-inputs',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-inputs.component.html',
  styleUrl: './user-inputs.component.css'
})
export class UserInputsComponent {
  enteredInitInv='0'
  enteredAnnualInv='0'
  enteredExpectedReturn='5'
  enteredDuration='10'

  private investmentService=inject(InvestmentsService)

  onSubmit(){
  this.investmentService.calculateInvestmentResults({
    initialInvestment:+this.enteredInitInv,
    duration:+this.enteredDuration,
    expectedReturn:+this.enteredExpectedReturn,
    annualInvestment:+this.enteredAnnualInv
  })

    this.enteredInitInv='0'
  this.enteredAnnualInv='0'
  this.enteredExpectedReturn='5'
  this.enteredDuration='10'
  }
}
