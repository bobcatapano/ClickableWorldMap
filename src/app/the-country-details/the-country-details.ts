import { Component, inject } from '@angular/core';
import { CountryService}  from '../../shared_services/countryDetails.Service';

//This service is to make the country details available to the router-outlet in the app.html file.
@Component({
  selector: 'app-the-country-details',
  standalone: true,
  templateUrl: './the-country-details.html',
  styleUrl: './the-country-details.css',
})
export class TheCountryDetails {
  countryService = inject(CountryService);
}
