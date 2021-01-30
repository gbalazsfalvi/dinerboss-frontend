// tslint:disable-next-line:quotemark
import { Company } from "../company/company.model";

export interface CustomerProfileDO {
    id: number;
    title: string;
    firstName: string;
    lastName: string;
    status: number;
    phoneNumber: string;
    email: string;
    companies: Array<Company>;

}