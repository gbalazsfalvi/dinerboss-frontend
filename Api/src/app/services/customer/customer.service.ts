import { Injectable } from '@angular/core';
import { PageCustomersSearch, CustomerControllerService } from 'src/app/shared/openapi';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../common/datasource-template/akita/akita.service';
import { LoaderService } from '../common/loader.service';
import { CustomerControllerWrapperService } from './customer-controller-wrapper.service';
import { CustomerProfileDO } from './customer.model';
import { CustomerQuery } from './customer.query';
import { CustomerState, CustomerStore } from './customer.store';

@Injectable({ providedIn: 'root' })
export class CustomerService extends BasePageableAkitaService<CustomerProfileDO, CustomerState, PageCustomersSearch>{

    constructor(
        protected store: CustomerStore,
        protected query: CustomerQuery,
        private controller: CustomerControllerService,
        loaderService: LoaderService
    ) {
        super(query, store, new CustomerControllerWrapperService(
            controller, `${environment.apiBaseUrl}`), loaderService);
        controller.configuration.basePath = `${environment.apiBaseUrl}`;
    }

}
