import { Routes } from '@angular/router';
/*import { App } from './app';*/
import { TheCountryDetails } from './the-country-details/the-country-details';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'index',
    pathMatch: 'full',
  },
  {
    path: 'index',
    component: TheCountryDetails,
  },
];
