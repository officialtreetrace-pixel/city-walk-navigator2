# City Walk Navigator

A visitor companion for City Walk Abuja: weather, place search, hotel reservations, a shuttle you can watch arrive on the map, and a trip summary.

**Live site:** _add your Netlify URL here after deploying_

## Features

- Account sign-up with a live password-strength meter and rule checklist, plus sign-in (demo auth, stored in the browser)
- Welcome hero for signed-in visitors
- Live weather for City Walk, with loading, error (with retry) and empty states
- Search places (debounced), filter by category, sort, save favourites (kept after reload)
- Detail page for each place (`/places/:id`) and a 404 page
- Hotel reservation form with field-level validation and a confirmation dialog
- Shuttle booking with an animated shuttle driving to the pickup point on a Leaflet map
- Trip summary built from your searches, views, bookings and rides
- Newsletter sign-up in the footer

## Built with

React, Vite, React Router, Leaflet. Weather from [Open-Meteo](https://open-meteo.com) (no key). Map tiles from OpenStreetMap. Place text and images from the City Walk launch booklet.

## Run it locally

    npm install
    npm run dev

Build for production with `npm run build`, then drag the `dist` folder onto app.netlify.com/drop. `public/_redirects` makes page refreshes work on every route.

## Structure

- `src/hooks`: `useFetch` (checks `response.ok`, aborts on cleanup), `useDebounce`, `useLocalStorage`, `useProgress`, plus `useAuth`, `useVisit`, `useFavourites`
- `src/context`: auth (`AuthProvider`) and visit log (`VisitProvider`); hooks throw if used outside their provider
- `src/components/ui`: Button, Card, Badge, Modal, Field, Status (reusable)
- `src/components/features`, `layout`, `pages`: app-specific pieces

## Honest limitations

- Accounts, bookings and the visit log live in `localStorage`. Passwords are SHA-256 hashed in the browser, which is not secure storage. A real app needs a server with proper hashing, email verification/OTP and sessions.
- Hotels are sample data, and the shuttle is a simulation, not live vehicle tracking.
- Map coordinates for places are approximate offsets from `CITY_CENTER` in `src/constants.js`.
- The trip summary is generated locally in `src/utils/summary.js`. To use an AI model, replace that function with a call to your own backend, so no API key ships in the browser.

## What I would do next

- Add a small Node/Express backend for auth, OTP and the AI trip summary (Gemini Flash or Claude, key kept server-side)
- Overlay the City Walk civil design map on the Leaflet map
- Add tests with Vitest and React Testing Library
