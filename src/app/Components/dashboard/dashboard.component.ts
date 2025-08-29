import { Component } from '@angular/core';
import { Employee } from '../../Models/Employee';
import { GetDetailsService } from '../../Services/get-details.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  objUser : Employee[] = [];
  
  constructor(private userservice:GetDetailsService)
  {

  }

  
  ngOnInit(): void {
    //alert('ng on it is calling');       working properly
    this.userservice.GetUserDetails().subscribe(
      {
      next: (res)=> this.objUser = res,   //apidata
      error: (err) => console.log("Request Failed!")
      }
    );
  }
  
}
