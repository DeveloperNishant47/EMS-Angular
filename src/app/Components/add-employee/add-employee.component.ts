import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AddEmpService } from '../../Services/add-emp.service';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.css'
})
export class AddEmployeeComponent 
{
  constructor(private addempservice:AddEmpService)
  {
    
  }
  registerForm = new FormGroup({
    fName: new FormControl(''),
    lName: new FormControl(''),
    phoneNum: new FormControl(''),
    address: new FormControl('')
  })

  createUser(): void
  {
    
    // console.warn(this.registerForm.value);
    this.addempservice.createUserAccount(this.registerForm.value).subscribe(res=>{
      console.log(res)
    })
    alert("Registered Successfully!");
  }
}
