# Weather Dashboard

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=flat)

> A weather dashboard built in vanilla JavaScript — no frameworks, no dependencies.

---

## What This Project Does

This application allows a user to search for any city in the world,
view current weather conditions, and browse a 5-day forecast.
It was built to demonstrate frontend engineering fundamentals:
async API consumption, dynamic DOM manipulation, and multi-step data pipelines.

---

## How a Request Flows Through the System

```
User types a city name and selects a country
     ↓
REST Countries API → populates the country dropdown on load
     ↓
Open-Meteo Geocoding API → searches for matching cities
     ↓
User selects a city from the results list
     ↓
Open-Meteo Forecast API → fetches current weather + 5-day forecast
     ↓
DOM is updated dynamically — no page reload
```

---

## Features

- Country dropdown populated dynamically from the REST Countries API
- City search with geocoding — returns up to 10 results
- Clickable city list — clicking a city loads its weather instantly
- Current weather card — temperature, wind speed, humidity, weather label
- 5-day forecast grid — max/min temperature, precipitation, weather label
- Weather codes converted to human-readable labels
- Dates formatted in French using the Intl API
- Enter key triggers city search
- Fully responsive layout

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Language | JavaScript ES6 |
| Markup | HTML5 |
| Styling | CSS3 — CSS Grid, Flexbox |
| APIs | REST Countries, Open-Meteo Geocoding, Open-Meteo Forecast |
| Runtime | Browser — no build tool required |

---

## APIs Used

| API | Purpose | Auth |
|-----|---------|------|
| [REST Countries](https://restcountries.com/v3.1/all?fields=name,cca2) | Load country list | None |
| [Open-Meteo Geocoding](https://geocoding-api.open-meteo.com/v1/search) | Search cities by name | None |
| [Open-Meteo Forecast](https://api.open-meteo.com/v1/forecast) | Fetch weather data | None |

All APIs are free and require no authentication.

---

## Project Structure

```
dashboard_meteo/
├── index.html   # Application structure and static layout
├── app.js       # All API calls, DOM manipulation, and business logic
└── style.css    # Layout, components, and responsive design
```

---

## Key Functions

| Function | Role |
|----------|------|
| `loadCountries()` | Fetches all countries and populates the dropdown |
| `searchCities()` | Validates input and calls the geocoding API |
| `displayCities()` | Renders city buttons in the results sidebar |
| `loadWeather()` | Fetches current weather and forecast for a city |
| `displayCurrentWeather()` | Renders the current weather card |
| `displayForecast()` | Renders the 5-day forecast grid |
| `formatDate()` | Formats ISO dates into readable French labels |
| `getWeatherLabel()` | Converts Open-Meteo weather codes into text |

---

## Local Setup

**1. Clone the repository**
```bash
git clone https://github.com/OjongBessongNKONGHO/dashboard-meteo.git
cd dashboard-meteo
```

**2. Open with Live Server**

Install the Live Server extension in VS Code, then right-click `index.html` and click **Open with Live Server**.

Or open directly in your browser:
```
index.html
```

Note: opening via Live Server is recommended to avoid browser CORS restrictions on API calls.

---

## Example

Search for **Paris** in **France**:

- The geocoding API returns a list of matching cities
- Clicking Paris loads real-time weather from Open-Meteo
- Current temperature, wind speed, humidity and weather condition are displayed
- The 5-day forecast shows max/min temperatures and precipitation per day

---

## Author

**Ojong Bessong NKONGHO**
BSc Computer Science and Engineering
Data ScienceTech Institute — Paris Campus

[GitHub](https://github.com/OjongBessongNKONGHO) · [LinkedIn](https://www.linkedin.com/in/nkongho-ojong)