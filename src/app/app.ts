import { AfterViewInit, Component, ElementRef, ViewChild, inject , signal } from '@angular/core';
import { WorldBankService } from '../shared_services/worldBankAPI.Service';
import { CountryService } from '../shared_services/countryDetails.Service';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit{
  protected readonly title = signal('jp-d280-world-map');

  //Creating the SVG container to be used in the ngAfterViewInit implementation
  @ViewChild('svgContainer', { static: true })
  svgContainer!: ElementRef<HTMLDivElement>;
  //////////////////////////////////////

  private dataService = inject(WorldBankService);
  private countryService = inject(CountryService);

  selectedCountry = '';

  // This will convert (load) the SVG into this component then setup the Mouse Event Handler
  async ngAfterViewInit() {
    /// load the SVG file and place it into the SVG container
    const response = await fetch('assets/SVG.svg');
    this.svgContainer.nativeElement.innerHTML = await response.text();
    const svg = this.svgContainer.nativeElement.querySelector('svg');
    /////////////////////

    if (!svg) return;

    // setting the Mouse click on Map Event Listener (Handler)
    svg.addEventListener('click', this.onMapClick.bind(this));
    ///////////////
  }

  // The method that get called when the click on map occurs
  onMapClick(event: MouseEvent): void {
    const element = event.target as SVGElement;

    if (element.tagName !== 'path') {
      return;
    }

    //This makes the clicked part of the map highlight while removing previous highlighted sections
    this.svgContainer.nativeElement
      .querySelectorAll('.selected')
      .forEach((el) => el.classList.remove('selected'));

    element.classList.add('selected');
    /////////////////////////////////////////////

    // Get the ID of the selected country (the two letter county code)
    this.selectedCountry = element.id;

    //The method that will trigger the service method
    this.loadCountryInfo(this.selectedCountry);
  }

  // Here's the method that is called to read the World Bank API DataService
  // Note: I am also writing a country service that will later show
  // the country information on HTML page
  private loadCountryInfo(countryCode: string): void {
    /// Read from the World Bank API
    this.dataService.getCountryInfo(countryCode).subscribe({
      next: (data) => {
        //The local variable that receives the information about the country
        const countryData = data[1][0];

        // I am using another Service to handle the Country Details data from the WorldBank API
        // This will be later used within the CountryDetails.html
        this.countryService.selectedCountryName.set(countryData.name);
        this.countryService.selectedCountryCapitalCity.set(countryData.capitalCity);
        this.countryService.selectedCountryRegion.set(countryData.region['value']);
        this.countryService.selectedCountryIncomeLevel.set(countryData.incomeLevel['value']);
        this.countryService.selectedCountryCapitalCityLongitude.set(countryData.longitude);
        this.countryService.selectedCountryCapitalCityLatitude.set(countryData.latitude);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
