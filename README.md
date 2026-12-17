## Configuration details of the project
Angular CLI: 22.0.4
Node: 24.18.0
Package Manager: npm 11.4.2
OS: win32 x64
Angular: 22.0.4

# Clickable World Map (Angular + World Bank API)

An Angular application that displays an interactive world map. Selecting a country on the map retrieves that country's details from the World Bank API and displays them.

This project was created for a class at Western Governors University (WGU) as coursework.

## Overview

The map is an SVG image that has been converted into an Angular component. Each country is a separate element in the SVG, so the application can respond to clicks on individual countries. When a country is selected, the app sends a request to the World Bank API and shows the response.

## Features

- Interactive world map built from an SVG file and implemented as an Angular component
- Click a country to select it
- Country details retrieved live from the World Bank API
- TODO: list the details displayed (for example, country name, capital, region, income level)

## How It Works

1. The SVG world map is rendered by an Angular component, and each country is a clickable element.
2. When the user selects a country, the component identifies which country was clicked.
3. The app requests that country's data from the World Bank API.
4. The response is displayed to the user as the country's details.

## Technologies Used

- [Angular](https://angular.dev/)
- TypeScript, HTML, and CSS
- [World Bank API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation)
- SVG
- TODO: confirm the Angular version (shown in `package.json`)

## Prerequisites

- [Node.js](https://nodejs.org/) and npm
- Angular CLI:
  ```bash
  npm install -g @angular/cli
  ```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/bobcatapano/AngularProject_ClickableWorldMap_Using_WorldBankAPI.git
   cd AngularProject_ClickableWorldMap_Using_WorldBankAPI
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   ng serve
   ```
4. Open `http://localhost:4200/` in your browser. The app reloads automatically when you change a source file.

## Other Commands

| Command | Purpose |
|---------|---------|
| `ng build` | Builds the project into the `dist/` directory |
| `ng test` | Runs unit tests |

## Data Source

Country information comes from the [World Bank API](https://api.worldbank.org/). This project is not affiliated with or endorsed by the World Bank.

## Academic Note

This repository was created for coursework at Western Governors University. It is intended for educational purposes.



