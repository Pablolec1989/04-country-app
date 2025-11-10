import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenuComponent } from '../../components/top-menu/top-menu.component';

@Component({
  selector: 'app-country-layout-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    TopMenuComponent
],
  templateUrl: './countryLayout-page.component.html',
})
export class CountryLayoutPageComponent { }
