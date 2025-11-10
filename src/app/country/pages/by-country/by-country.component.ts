import { CommonModule } from '@angular/common';
import { Component, inject, resource, signal } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { firstValueFrom, of } from 'rxjs';
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import CountryRoutes from '../../country.routes';

@Component({
  selector: 'by-country',
  standalone: true,
  imports: [
    CommonModule,
    CountryListComponent,
    SearchInputComponent
  ],
  templateUrl: './by-country.component.html',
})
export class ByCountryComponent {

  countryService = inject(CountryService);
  query = signal('');

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) {
        return of([]); //of devuelve un Observable
      }
      return this.countryService.searchByCountry(params.query);
    }
  })


  // countryResource = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {
  //     if (!params.query) {
  //       return [];
  //     }
  //     return await firstValueFrom
  //       (this.countryService.searchByCountry(params.query));
  //   }
  // })
}
