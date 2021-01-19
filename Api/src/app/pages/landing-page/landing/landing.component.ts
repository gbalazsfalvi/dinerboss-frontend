import { AfterViewInit, Component, ElementRef, OnInit } from '@angular/core';
import { MenuItem } from 'src/app/menu-item';
import { SuperadminService } from 'src/app/services/domain/league/league.service';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit, AfterViewInit {
  menuItems: MenuItem[] = [

    {
      label: 'Rólunk',
      icon: 'help'
    },
    {
      label: 'Szolgáltatások',
      icon: 'attach_money'
    },
    {
      label: 'Áraink',
      icon: 'notes'
    },
    {
      label: 'Ajánlatkérés',
      icon: 'slideshow'
    },
    {
      label: 'Bejelentkezés',
      icon: 'login'
    },
  ];
  constructor(private elementRef: ElementRef, private app: SuperadminService,) { }
  ngOnInit(): void {
    this.app.login('a@asdaasd.hu', 'tesztasdasd').subscribe((resp) => {
      console.log(resp);

    });
  }
  ngAfterViewInit(): void {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundImage = 'url(\'assets/background.jpg\'';
  }


}
