import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CommodityControllerService, CreateCommodityDTO, CreateCommodityResponse, PageCommoditySearch } from 'src/app/shared/openapi';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../common/datasource-template/akita/akita.service';
import { LoaderService } from '../common/loader.service';
import { CommodityControllerWrapperService } from './commodity-controller-wrapper.service';
import { Commodity } from './commodity.model';
import { CommodityQuery } from './commodity.query';
import { CommodityState, CommodityStore } from './commodity.store';

@Injectable({ providedIn: 'root' })
export class CommodityService extends BasePageableAkitaService<Commodity, CommodityState, PageCommoditySearch>{

    constructor(
        protected store: CommodityStore,
        protected query: CommodityQuery,
        private controller: CommodityControllerService,
        loaderService: LoaderService
    ) {
        super(query, store, new CommodityControllerWrapperService(
            controller, `${environment.apiBaseUrl}`), loaderService);
        controller.configuration.basePath = `${environment.apiBaseUrl}`;
    }

    create(dto: CreateCommodityDTO): Observable<CreateCommodityResponse> {
        return this.controller.createCommodity({ commodity: dto }).pipe(
            map((response: CreateCommodityResponse) => {
                return response;
            })
        );
    }
}
