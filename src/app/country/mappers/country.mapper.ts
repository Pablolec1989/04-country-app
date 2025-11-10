import { RESTCountry, Translation } from '../interfaces/rest-contries.interface';
import { Country } from '../interfaces/country.interface';
export class CountryMapper {

  static mapRestCountryToCountry(restCountry: RESTCountry) : Country {
    return {
      cca2: restCountry.cca2,
      flag: restCountry.flag,
      flagSvg: restCountry.flags.svg,
      name: restCountry.translations['spa'].common ?? 'No spanish name',
      capital: restCountry.capital.join(','),
      population: restCountry.population,
      region: restCountry.region,
      subregion: restCountry.subregion,
    };
  }

  static mapRestCountriesToCountries(restCountries: RESTCountry[]) : Country[] {
    return restCountries.map(resp => CountryMapper.mapRestCountryToCountry(resp));
  }
}