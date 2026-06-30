import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInputsComponent } from './user-inputs.component';


@NgModule({
  declarations: [UserInputsComponent],
  imports: [
    FormsModule
  ],
  exports:[UserInputsComponent]
})
export class UserModule { }