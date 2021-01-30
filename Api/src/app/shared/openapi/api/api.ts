export * from './adminController.service';
import { AdminControllerService } from './adminController.service';
export * from './companyController.service';
import { CompanyControllerService } from './companyController.service';
export * from './customerController.service';
import { CustomerControllerService } from './customerController.service';
export * from './storeController.service';
import { StoreControllerService } from './storeController.service';
export const APIS = [AdminControllerService, CompanyControllerService, CustomerControllerService, StoreControllerService];
