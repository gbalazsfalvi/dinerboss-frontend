import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { ConfirmDeleteComponent } from 'src/app/common-base/confirm-delete/confirm-delete.component';
import { CurrentUserService } from 'src/app/services/auth/current-user.service';
import { BaseList } from 'src/app/services/common/datasource-template/base-list';
import { DateUtil } from 'src/app/services/common/date-util';
import { NotificationService } from 'src/app/services/common/notification.service';
import { Tool } from 'src/app/services/tool/tool.model';
import { ToolService } from 'src/app/services/tool/tool.service';
import { ToolState } from 'src/app/services/tool/tool.store';
import { PageCommoditySearch, PageStoreSearch } from 'src/app/shared/openapi';

@Component({
  selector: 'app-list-tools',
  templateUrl: './list-tools.component.html',
  styleUrls: ['./list-tools.component.css']
})
export class ListToolsComponent extends BaseList<Tool, ToolState, PageCommoditySearch> {
  searchValueForm: FormControl = new FormControl();
  id: string;
  storeIds: number[];
  constructor(
    private service: ToolService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private notify: NotificationService,
    private currentUserService: CurrentUserService
  ) {
    super(service, router);
  }

  initColumns(): string[] {
    return ['select', 'id', 'name', 'actions'];
  }
  initColumnsOnDevice(): string[] {
    return this.initColumns();
  }
  initFilter(): void {
    this.searchControlInit(this.searchValueForm);
  }
  initDataSource(): void {
    const ids = this.currentUserService.getCompanies().map(p => p.id);
    /* this.service.getStoresByCompIds(ids).subscribe(() => {
      const stores = this.service.getAll();
      const storeIds = stores.map(s => s.id);
      this.storeIds = storeIds;
    }); */
    this.sort.direction = 'asc';
    this.paginator.pageIndex = 0;
    this.paginator.pageSize = 10;
    this.loadDataSource();
  }
  searchParams(): PageStoreSearch {
    const ids = this.currentUserService.getCompanies().map(p => p.id);
    if (ids) {
      if (this.searchValueForm.value) {
        return {
          compIds: ids,
          value: this.searchValueForm.value
        };
      }
      return {
        compIds: ids,
      };
    }
    return {
    };
  }
  // tslint:disable-next-line:typedef
  localizeDate(date: Date) {
    return DateUtil.getDate(date);
  }
  onCreate() {
    this.router.navigate(['create-tool'], { relativeTo: this.route });
  }
  onDelete(row) {
    const deleteTitle = 'Eszköz törlése';
    const dialogRef = this.dialog.open(ConfirmDeleteComponent, {
      width: '500px',
      height: '200px',
      disableClose: true,
      data: deleteTitle
    });
    const dialogSub = dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.service.delete(row.id).subscribe((resp) => {
          this.notify.successMessage('Sikeres törlés.');
          this.loadDataSource();
        });
      }
    }, () => {
      this.notify.error('Törlés sikertelen');

    });
  }
  onEdit(row: Tool) {
    this.router.navigate([row.id, 'modify-tool'], { relativeTo: this.route });

  }
}
