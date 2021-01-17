import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { LeagueController } from './league/league-controller.service';
import { HttpLeagueController } from './league/http-league-controller.service';
import { Optional } from '@angular/core';
import { SkipSelf } from '@angular/core';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers:
    [
      { provide: LeagueController, useClass: HttpLeagueController }
    ]
})
export class DomainModule {
  constructor(@Optional() @SkipSelf() parentModule: DomainModule) {
    console.log('http domain module');
    if (parentModule) {
      throw new Error(
        'DomainModule is already loaded. Import it in the AppModule only');
    }
  }
 }
