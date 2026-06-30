import { NgModule } from '@angular/core';
import { InvestmentListComponent } from './investment-list.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [InvestmentListComponent],
  imports: [
CommonModule
  ],
  exports:[InvestmentListComponent]
})
export class InvestmentModule { }