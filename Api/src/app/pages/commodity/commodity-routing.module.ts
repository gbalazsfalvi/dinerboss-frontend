import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CommoditiesToolsComponent } from './commodities-tools/commodities-tools.component';
import { CreateCommodityComponent } from './commodities-tools/create-commodity/create-commodity.component';


const routes: Routes = [
    { path: '', component: CommoditiesToolsComponent },
    { path: 'create', component: CreateCommodityComponent },

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CommoditiesRoutingModule { }
