import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingComponent } from './landing/landing.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { LandingPageRoutingModule } from './landing-page-routing.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { AboutUsComponent } from './landing/about-us/about-us.component';
import { SzolgaltatasokComponent } from './landing/szolgaltatasok/szolgaltatasok.component';
import { PricesComponent } from './landing/prices/prices.component';



@NgModule({
  declarations: [LandingComponent, AboutUsComponent, SzolgaltatasokComponent, PricesComponent],
  imports: [

    CommonModule,
    LandingPageRoutingModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    FlexLayoutModule,

  ]
})
export class LandingPageModule { }
