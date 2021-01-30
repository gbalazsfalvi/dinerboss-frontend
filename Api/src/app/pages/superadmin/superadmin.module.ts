import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { SuperadminRoutingModule } from './superadmin-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SuperadminLayoutComponent } from './superadmin-layout/superadmin-layout.component';
import { SuperadminCompaniesComponent } from './dashboard/superadmin-companies/superadmin-companies.component';
import { CommonBaseModule } from 'src/app/common-base/common-base.module';
import { CreateCompanyComponent } from './dashboard/superadmin-companies/create-company/create-company.component';



@NgModule({
  declarations: [DashboardComponent, SuperadminLayoutComponent, SuperadminCompaniesComponent, CreateCompanyComponent],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    FlexLayoutModule,
    SuperadminRoutingModule,
    CommonBaseModule
  ]
})
export class SuperadminModule { }
