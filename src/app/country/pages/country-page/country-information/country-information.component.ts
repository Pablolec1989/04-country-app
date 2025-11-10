import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Country } from '../../../interfaces/country.interface';

@Component({
  selector: 'country-information-page',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './country-information.component.html',
})
export class CountryInformationComponent {

  country = input.required<Country>()

  currentYear = computed(() => {
    return new Date().getFullYear();
  });
}
