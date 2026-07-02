import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
  })
export class WorldBankService {
  constructor(private http: HttpClient) { }

  //The method that accepts a two-letter country code that returns gathered info from API (for the selected country)
  getCountryInfo(countryCode: string): Observable<any> {
    const url = `https://api.worldbank.org/v2/country/${countryCode}?format=json`;
    return this.http.get<any>(url);
  }
}
