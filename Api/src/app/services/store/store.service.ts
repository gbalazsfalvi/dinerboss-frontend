import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CreateStoreDTO, CreateStoreResponse, DeleteStoreResponse, PageStoreSearch, StoreControllerService } from 'src/app/shared/openapi';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../common/datasource-template/akita/akita.service';
import { LoaderService } from '../common/loader.service';
import { StoreControllerWrapperService } from './store-controller-wrapper.service';
import { Store } from './store.model';
import { StoreQuery } from './store.query';
import { StoreState, StoreStore } from './store.store';

@Injectable({ providedIn: 'root' })
export class StoreService extends BasePageableAkitaService<Store, StoreState, PageStoreSearch>{

    constructor(
        protected store: StoreStore,
        protected query: StoreQuery,
        private controller: StoreControllerService,
        loaderService: LoaderService
    ) {
        super(query, store, new StoreControllerWrapperService(
            controller, `${environment.apiBaseUrl}`), loaderService);
        controller.configuration.basePath = `${environment.apiBaseUrl}`;
    }

    create(dto: CreateStoreDTO): Observable<CreateStoreResponse> {
        return this.controller.createStore({ store: dto }).pipe(
            map((response: CreateStoreResponse) => {
                return response;
            })
        );
    }
    delete(id: number): Observable<number> {
        return this.controller.deleteStore({ id }).pipe(
            map((response: DeleteStoreResponse) => response.rc)
        );
    }
}
