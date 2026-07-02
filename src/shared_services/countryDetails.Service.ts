import {Injectable, signal} from '@angular/core';
//This takes the data from the WorldBankAPI and writes them to this service
//which sets them in the 'app.ts' component.
// The reading of these values occurs in 'TheCountryDetailsService' and
// is injected in the CountryDetails component (later read in its HTML)
@Injectable({ providedIn: 'root' })
export class CountryService {
  selectedCountryName = signal('');
  selectedCountryCapitalCity = signal('');
  selectedCountryRegion = signal('');
  selectedCountryIncomeLevel = signal('');
  selectedCountryCapitalCityLongitude = signal('');
  selectedCountryCapitalCityLatitude = signal('');
}
