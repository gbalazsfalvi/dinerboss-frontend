import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CreateCompanyComponent } from './dashboard/superadmin-companies/create-company/create-company.component';
const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'create', component: CreateCompanyComponent }

];
@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SuperadminRoutingModule { }
