# Horus Air

A demo airline website: search flights between Cairo and 7 destinations,
compare generated fares, book demo trips and manage bookings.

Built with vanilla HTML, CSS and JavaScript — no frameworks, no build step.

## Features

- Flight search (from / to / date / passengers) with swap button and validation
- Three daily departures per route (morning / afternoon / evening) with
  generated flight numbers, durations and prices
- Booking flow: passenger details modal, confirmation with booking reference
- "My trips": bookings saved in localStorage, with cancellation
- 8 destination cards (click one to pre-fill the search form)
- Why-fly and fleet sections, animated gradient background,
  reveal-on-scroll animations, fully responsive

## Tech

- `index.html` — page structure, search form, modals
- `style.css` — design system, layout, animations, responsive rules
- `data.js` — airports, routes, destinations, fleet (sample data)
- `app.js` — search, flight generation, booking, localStorage, UI logic

Open `index.html` in a browser, or serve the folder with any static server.

## Notes

- Horus Air is a fictional airline. All flights, fares and stats are demo data.
- Destination photos are free images from Wikimedia Commons, hotlinked from
  their thumbnails. Credits: see file names in `data.js`.
- The booking flow is a front-end demo: no payment, no real tickets.
- The four "Why fly Horus" photos are also from Wikimedia Commons:
  - `perk-bag.jpg`: Luggage awaiting loading at airport IMG 3140.JPG (CC BY 3.0), Wikimedia Commons
  - `perk-meal.jpg`: China Airlines Economy Class Meal B-18918.jpg (CC BY 2.0), Wikimedia Commons
  - `perk-seat.jpg`: Lufthansa 787 economy.jpg (CC BY 2.0), Wikimedia Commons
  - `perk-time.jpg`: Departures board at Miami Airport in Florida, US.jpg (CC BY-SA 2.0), Wikimedia Commons
