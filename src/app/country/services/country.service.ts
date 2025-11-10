import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-contries.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { Country } from '../interfaces/country.interface';
import { map, Observable, catchError, throwError, delay } from 'rxjs';


const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  http = inject(HttpClient);

  countries = signal<Country[]>([]);


  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`)
      .pipe(
      map(CountryMapper.mapRestCountriesToCountries),
      catchError((error) => {
        return throwError(() =>
          new Error("No se pudo obtener paises con la capital"));
      })
    );
  }

  searchByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    return this.http.get<RESTCountry[]>(`${API_URL}/name/${query}`)
      .pipe(
        map(CountryMapper.mapRestCountriesToCountries),
        delay(2000),
        catchError((error) => {
          return throwError(() =>
            new Error("No se pudo obtener paises con ese nombre"));
        })
      );
  }

  searchCountryByAplhaCode(code: string) {
    const url = `${API_URL}/alpha/${code}`;

    return this.http.get<RESTCountry[]>(url)
      .pipe(
        map(CountryMapper.mapRestCountriesToCountries),
        map((countries) => countries.length > 0 ? countries[0] : null),
      catchError((error) => {
        return throwError(() =>
          new Error("No se pudo obtener paises con ese codigo"));
      })
    );
  }






}

