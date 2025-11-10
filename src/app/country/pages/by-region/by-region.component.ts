import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";

@Component({
  selector: 'by-region',
  standalone: true,
  imports: [
    CommonModule,
    CountryListComponent
],
  templateUrl: './by-region.component.html',
})
export class ByRegionComponent { }
