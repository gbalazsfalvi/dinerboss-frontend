import { Injectable } from '@angular/core';
import { CompanyControllerService, PageCompaniesSearch } from 'src/app/shared/openapi';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../common/datasource-template/akita/akita.service';
import { LoaderService } from '../common/loader.service';
import { CompanyControllerWrapperService } from './company-controller-wrapper.service';
import { Company } from './company.model';
import { CompanyQuery } from './company.query';
import { CompanyState, CompanyStore } from './company.store';

@Injectable({ providedIn: 'root' })
export class CompanyService extends BasePageableAkitaService<Company, CompanyState, PageCompaniesSearch>{

    constructor(
        protected store: CompanyStore,
        protected query: CompanyQuery,
        private controller: CompanyControllerService,
        loaderService: LoaderService
    ) {
        super(query, store, new CompanyControllerWrapperService(
            controller, `${environment.apiBaseUrl}`), loaderService);
        controller.configuration.basePath = `${environment.apiBaseUrl}`;
    }
}
