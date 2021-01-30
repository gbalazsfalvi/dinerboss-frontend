import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BaseList } from 'src/app/services/common/datasource-template/base-list';
import { DateUtil } from 'src/app/services/common/date-util';
import { Company } from 'src/app/services/company/company.model';
import { CompanyService } from 'src/app/services/company/company.service';
import { CompanyState } from 'src/app/services/company/company.store';
import { PageCompaniesSearch } from 'src/app/shared/openapi';

@Component({
  selector: 'app-superadmin-companies',
  templateUrl: './superadmin-companies.component.html',
  styleUrls: ['./superadmin-companies.component.scss']
})
export class SuperadminCompaniesComponent extends BaseList<Company, CompanyState, PageCompaniesSearch> {
  constructor(
    private service: CompanyService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'id', 'name', 'address', 'founded', 'actions'];
  }
  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  initFilter(): void {
  }
  initDataSource(): void {
    this.sort.active = 'name';
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;
    console.log('test');

    this.loadDataSource();
  }
  searchParams(): PageCompaniesSearch {

    return {
    };
  }
  // tslint:disable-next-line:typedef
  localizeDate(date: Date) {
    return DateUtil.getDate(date);
  }
  onCreate() {
    this.router.navigate(['create'], { relativeTo: this.route });
  }
}
