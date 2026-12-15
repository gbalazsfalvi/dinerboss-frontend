# Diner Boss — frontend

Angular client of **Diner Boss**, my BSc thesis in Computer Science at the University of Miskolc (2021): an operations platform for fast-food businesses, smaller restaurants and hospitality SMEs, including companies that run several locations.

The REST API is in [dinerboss-backend](https://github.com/gbalazsfalvi/dinerboss-backend); a summary is on [balazsfalvi.hu](https://balazsfalvi.hu/work/restaurant-platform/).

## What it does

- Separate interfaces for the operator (superadmin), restaurant owners and employees.
- Stores, customers and employees, commodities and storages.
- Cash-register checkout, reports and statistics.
- A typed API client generated from the backend's OpenAPI specification.

## Stack

Angular 10 · Angular Material · TypeScript · RxJS · OpenAPI Generator

## Run locally

The app lives in [`Api/`](Api). Requirements: Node.js 12 or 14 (the versions supported by Angular 10) and a running backend.

```sh
cd Api
npm ci
npm start
```

## About this public copy

The commit history from January to April 2021 is kept with its original dates. Before publication, the author identity was unified and an example IP address in the API specification was replaced with a documentation address.
