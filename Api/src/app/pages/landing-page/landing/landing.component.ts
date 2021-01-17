import { AfterViewInit, Component, ElementRef, OnInit } from '@angular/core';
import { MenuItem } from 'src/app/menu-item';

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
  constructor(private elementRef: ElementRef) { }
  ngOnInit(): void {

  }
  ngAfterViewInit(): void {
    this.elementRef.nativeElement.ownerDocument.body.style.backgroundImage = 'url(\'assets/background.jpg\'';
  }


}
