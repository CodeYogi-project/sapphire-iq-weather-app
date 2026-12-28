# WeatherDekho

**Student:** Karan Kapoor | **Domain:** Frontend
**Live link:** https://weatherdekho-app.vercel.app

## 1. Overview
A React and Material UI weather application connected to the OpenWeatherMap REST API for searching cities, viewing current conditions with dynamic UI states, switching between Celsius and Fahrenheit, and handling invalid inputs or API errors cleanly. Built for Sapphire IQ Batch 151226 (Project 1).

## 2. Tech stack
- React (Vite), JavaScript (ES6+)
- Material UI (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`)
- OpenWeatherMap REST API
- Vercel (SPA rewrite configured in `vercel.json`)

## 3. Features
- [x] Material UI setup and component styling (Module 1)
- [x] Controlled `SearchBox.jsx` with whitespace and minimum-length validation (Module 2)
- [x] OpenWeatherMap API integration using `fetch` / `async/await`, wind speed, and country parsing (Module 3)
- [x] `InfoBox.jsx` card layout with temperature threshold highlighting (Module 4)
- [x] `WeatherApp.jsx` lifted state, initial default city load (Delhi), and Last Updated timestamp (Module 5)
- [x] Conditional icons/backgrounds (including `<= 0°C` frost tier), Celsius/Fahrenheit toggle, and `MUI Alert` error states (Module 6)

## 4. Screenshots
![WeatherDekho Home](public/home.png)

## 5. Getting started
1. `git clone https://github.com/CodeYogi-project/sapphire-iq-weather-app.git`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your OpenWeatherMap API key
4. `npm run dev`

## 6. Environment variables
|            Name            |                       What it is                           |
|            ---             |                           ---                              |
| `VITE_OPENWEATHER_API_KEY` | OpenWeatherMap API key used for fetching live weather data |

## 8. Tests
Manual verification performed in incognito mode across desktop, tablet (768 px), and mobile (375 px) viewports, including city search, Celsius/Fahrenheit toggle, invalid/empty input validation, `MUI Alert` error handling, and page refresh.

## 9. Known limitations
- Free-tier OpenWeatherMap API rate limits may temporarily throttle rapid repeated searches.
