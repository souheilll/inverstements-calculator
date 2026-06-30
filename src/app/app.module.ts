import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { UserModule } from './user-inputs/user.module';
import { AppComponent } from './app.component';
import { InvestmentModule } from './investment-list/investment.module';
import { BrowserModule } from '@angular/platform-browser';



@NgModule({
  declarations: [AppComponent,HeaderComponent],
  imports: [
    BrowserModule,
    UserModule,
    InvestmentModule
  ],
  bootstrap:[AppComponent]
})
export class AppModule { }
