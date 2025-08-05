# GraphQL Travel Planning API

This project is a **GraphQL API** designed to support a travel planning application by providing:
- City suggestions based on user input
- Weather forecasts for selected cities
- Activity recommendations ranked by current weather

The backend integrates with the [Open-Meteo API](https://www.open-meteo.com/) for geolocation and weather data.

---

## Overview of Architecture & Technical Choices

- **Language & Runtime**: TypeScript + Node.js for type safety and modern JavaScript features.
- **GraphQL Server**: Apollo Server for schema-first GraphQL API development.
- **Resolvers**: 
  - `cityResolver`: Returns city suggestions using Open-Meteo geocoding.
  - `weatherResolver`: Fetches current weather data.
  - `activityResolver`: Scores activities based on weather and temperature.
- **External APIs**:
  - Open-Meteo Geocoding API
  - Open-Meteo Weather Forecast API
- **Testing**:
  - `Jest` + `Supertest` used for testing GraphQL queries and resolvers.
- **Code Organization**:
  - `src/` – Contains resolvers and GraphQL schema logic.
  - `__tests__/` – Contains unit tests per resolver.
- **Clean separation of concerns** for maintainability and scaling.

---

## Omissions & Trade-Offs

| Area                  | Decision & Reason |
|-----------------------|-------------------|
| **Frontend**          | Skipped as the test focuses on the API layer. |
| **Authentication**    | Not implemented to focus on core resolver logic. |
| **Pagination/Rate Limiting** | Skipped to prioritize simplicity and test case coverage. |
| **Weather Forecasting (future)** | Only current weather is used for simplicity and demo purposes. |
| **Activity Scoring Weights** | Hardcoded rules; no machine learning or user preferences considered. |

---

## Improvements & Extensions (with more time)

- Add **pagination and fuzzy matching** to `citySuggestions`.
- Support **multi-day weather forecasts** and filter activities based on date/time.
- Add **authentication and rate-limiting** to secure the API.
- Introduce **user preferences** (e.g., prefer indoor vs. outdoor).
- Implement **GraphQL schema validation & TypeScript types** using `graphql-codegen`.
- Add **CI/CD pipeline** and Docker support for deployment.
- Use **Redis caching** to reduce API calls to Open-Meteo.

---

## Setup & Run Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

---

### Installation

```bash
# Clone the repo
git clone https://github.com/your-org/graphql-travel-api.git
cd graphql-travel-api

# Install dependencies
npm install
```

---

### Running the App

```bash
# Start the GraphQL server
npm run dev
```

The API will be available at:  
**http://localhost:4000/**  
You can access the GraphQL Playground UI at this URL to explore and test queries.

---

### Running Tests

```bash
npm test
```

This runs all unit tests under `__tests__/`.

---

### Directory Structure

```
.
├── __tests__/
│   ├── activityResolver.test.ts
│   ├── cityResolver.test.ts
│   └── weatherResolver.test.ts
├── src/
│   ├── resolvers/
│   │   ├── activityResolver.ts
│   │   ├── cityResolver.ts
│   │   ├── weatherResolver.ts
│   │   └── index.ts
│   └── index.ts (server entry)
├── package.json
├── tsconfig.json
└── README.md
```

---

Feel free to reach out if you'd like to contribute or extend this project further.