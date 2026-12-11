# City Walk Navigator

A community navigation, hospitality, and local discovery web application built for residents and visitors of **City Walk Abuja**.

City Walk Navigator helps people move effortlessly around City Walk with live shuttle tracking, pre-arrival hotel reservations, curated places to visit, trip planning, weather updates, and community newsletter signups.

---

## Key Features

- **Shuttle & Community Map (`ShuttlePage.jsx`, `ShuttleMap.jsx`):** Interactive Leaflet map displaying places, active shuttle routes, pickup points, and live shuttle movement with directional heading.
- **Explore & Place Details (`ExplorePage.jsx`, `PlaceDetailPage.jsx`, `PlaceCard.jsx`):** Browse recommended spots in City Walk, view place details, save favourites, and track visit progress.
- **Pre-Arrival Hotel Bookings (`HotelsPage.jsx`, `HotelForm.jsx`):** Browse hotels and submit reservations before arriving.
- **Trip Planning & Weather (`TripPage.jsx`, `WeatherPanel.jsx`):** Plan visits and check local weather conditions.
- **Authentication & Newsletter (`LoginPage.jsx`, `AuthForm.jsx`, `NewsletterForm.jsx`):** Account authentication and newsletter subscription for City Walk updates.

---

## Tech Stack

- **Frontend:** React + Vite
- **Mapping:** Leaflet (`leaflet`)
- **Linting:** Oxlint
- **Styling:** CSS

---

## Project Structure

```text
city-walk-navigator/
├── src/
│   ├── components/
│   │   ├── features/
│   │   │   ├── AuthForm.jsx
│   │   │   ├── HotelForm.jsx
│   │   │   ├── NewsletterForm.jsx
│   │   │   ├── PasswordStrength.jsx
│   │   │   ├── PlaceCard.jsx
│   │   │   ├── ShuttleMap.jsx
│   │   │   └── WeatherPanel.jsx
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx
│   │   │   ├── SiteFooter.jsx
│   │   │   └── SiteHeader.jsx
│   │   └── ui/
│   ├── context/
│   │   ├── auth-context.js
│   │   ├── AuthProvider.jsx
│   │   ├── visit-context.js
│   │   └── VisitProvider.jsx
│   ├── data/
│   │   ├── hotels.js
│   │   └── places.js
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useDebounce.js
│   │   ├── useFavourites.js
│   │   ├── useFetch.js
│   │   ├── useLocalStorage.js
│   │   ├── useProgress.js
│   │   └── useVisit.js
│   ├── pages/
│   │   ├── ExplorePage.jsx
│   │   ├── HomePage.jsx
│   │   ├── HotelsPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── PlaceDetailPage.jsx
│   │   ├── ShuttlePage.jsx
│   │   └── TripPage.jsx
│   ├── utils/
│   │   ├── geo.js
│   │   ├── password.js
│   │   ├── summary.js
│   │   ├── validate.js
│   │   └── weather.js
│   ├── App.jsx
│   ├── constants.js
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── README.md
└── vite.config.js
