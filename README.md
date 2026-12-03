# Public Transport App


A TypeScript application that simulates a public transport management system. The project demonstrates object-oriented programming principles, inheritance, generics, encapsulation, and unit testing.


## Features


**Vehicle management** – represents buses and trams with individual vehicle numbers and maximum speeds.
**Bus management** – stores fuel consumption information and enforces a maximum speed limit.
**Tram management** – stores the number of wagons and enforces a maximum speed limit.
**Depot management** – manages collections of vehicles and prevents duplicate assignments.
**Vehicle transfers** – transfers vehicles between depots while maintaining consistent depot assignments.
**Depot statistics** – calculates total fuel consumption for bus depots and total wagon count for tram depots.
**Input validation** – validates vehicle and depot properties to prevent invalid data.
## Technologies


TypeScript
Node.js
Vitest
## Project Structure

```
public-transport-app/
├── src/
│   ├── models/
│   │   ├── Bus.ts
│   │   ├── BusDepot.ts
│   │   ├── Depot.ts
│   │   ├── DepotInfo.ts
│   │   ├── Tram.ts
│   │   ├── TramDepot.ts
│   │   └── Vehicle.ts
│   └── index.ts
├── tests/
│   ├── Bus.test.ts
│   ├── BusDepot.test.ts
│   ├── Depot.test.ts
│   ├── Tram.test.ts
│   ├── TramDepot.test.ts
│   └── Vehicle.test.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started


### Prerequisites


Node.js
npm
### Installation


Clone the repository and install dependencies:


    git clone https://github.com/latajacysmok/public-transport-app.git
    cd public-transport-app
    npm install


### Available Scripts


| Command | Description |
|---|---|
| npm run check | Checks TypeScript types without generating output files. |
| npm run build | Compiles TypeScript files into JavaScript. |
| npm start | Runs the compiled application. |
| npm test | Runs the test suite once. |
| npm run test:watch | Runs tests in watch mode. |


### Running the Application


Build the project and run it:


    npm run build
    npm start


### Running Tests


Run all tests:


    npm test


Run tests in watch mode:


    npm run test:watch


## Project Status


The project includes vehicle and depot management functionality, input validation, vehicle transfers, depot statistics, and automated unit tests.