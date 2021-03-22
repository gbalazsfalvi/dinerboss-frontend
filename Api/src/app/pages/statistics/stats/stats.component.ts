import { OnChanges, SimpleChanges } from '@angular/core';
import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import * as moment from 'moment';
import { now } from 'moment';
import { SimpleCard } from 'src/app/common-base/simple-card/simple-card.component';
import { CompanyService } from 'src/app/services/company/company.service';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.css']
})
export class StatsComponent implements OnInit, OnChanges {
  storeIncomeData;
  view: any[] = [window.innerWidth - 350, 350];
  constructor(
    private companyService: CompanyService,
    private changeDetectorRef: ChangeDetectorRef,

  ) { }
  multi;
  allRegistered: SimpleCard;
  // options
  showXAxis = true;
  showYAxis = true;
  gradient = true;
  showLegend = true;
  showXAxisLabel = true;
  xAxisLabel = '';
  showYAxisLabel = true;
  yAxisLabel = '';
  legendTitle = '';
  colorScheme = {
    domain: ['#c59a6b', '#894e00', '#dd4b47']
  };
  legend = true;
  showLabels = true;
  animations = true;
  xAxis = true;
  yAxis = true;
  timeline = true;
  ngOnInit(): void {
    this.fillStoreIncomeData(7);
    this.allRegistered = {
      sum: 2,
      proValue: 3,
      liteValue: 4
    };
  }

  fillStoreIncomeData(days) {
    console.log('asd');
    const data = new Array<ChartSeries>();
    this.storeIncomeData = new Array<ChartSeries>();
    this.companyService.getStoreIncomes({ storeIds: [20, 23], days: 14 }).subscribe((resp) => {
      this.storeIncomeData = resp.data;
      this.companyService.getStoreReports({ storeIds: [20], days: 14 }).subscribe((resp) => {
        this.multi = resp.data;
      });
    });

  }
  ngOnChanges(changes: SimpleChanges): void {
  }
  onSelect($event) {
  }

  onActivate(data): void {
  }

  onDeactivate(data): void {
  }
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    // tslint:disable-next-line:no-unused-expression
    this.view = [window.innerWidth - 350, 350];
    this.changeDetectorRef.detectChanges();
  }
}
export interface ChartSeries {
  name: string;
  series: ChartDatas[];
}
export interface ChartDatas {
  name: string;
  value: number;
}
