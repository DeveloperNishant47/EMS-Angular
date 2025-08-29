import { Routes } from '@angular/router';
import { DashboardComponent } from './Components/dashboard/dashboard.component';
import { AddEmployeeComponent } from './Components/add-employee/add-employee.component';

export const routes: Routes = [
    {
        path: 'Dashboard',
        component: DashboardComponent
    },

    {
        path: 'Register',
        component: AddEmployeeComponent
    }
];
