# Airline Reservation and Operations

A front-end prototype of an airline management console. It covers flight search and booking, seat selection, crew management, flight operations, passenger check-in, revenue analytics, loyalty management and airport operations.

The app is plain HTML, CSS and JavaScript. It has no build step and no dependencies. All data is sample data kept in memory, so changes reset when the page is reloaded.

## Files

- `index.html`: page structure, navigation and the container for each module
- `styles.css`: layout, typography, colors and the light and dark themes
- `script.js`: sample data, module rendering and event handling
- `README.md`: this file

## Running the app

1. Unzip the archive.
2. Open `index.html` in a current version of Chrome, Edge, Firefox or Safari.

No server or installation is needed. An internet connection is needed only to load the Barlow fonts from Google Fonts. Without it, the page uses the system sans-serif font.

## Modules

- **Booking:** filter flights by origin and destination, then choose seats for a flight.
- **Seats:** a seat map with 12 rows of seats A to F, with an aisle between C and D. That gives 72 seats per flight. Select a free seat, enter a passenger name and confirm. The booking is added to Passengers and the seat is marked as taken.
- **Crew:** roster with role, base, monthly duty hours and duty status. Use the dropdown to assign crew to a flight or to Standby. Duty status shows Near limit from 90 hours and Over limit from 100 hours.
- **Operations:** departure board. Advance moves a flight through Scheduled, Boarding, Departed and Landed. +15 min adds a delay.
- **Passengers:** search by name, reference or flight. Click the check-in status to move it through Not checked in, Checked in and Boarded.
- **Revenue:** ticket revenue per flight (seats sold multiplied by fare), load factor per flight and average fare. The 14 percent ancillary figure is a fixed estimate for illustration only.
- **Loyalty:** members, tiers and progress to the next tier. Blue is the entry tier. Silver starts at 25,000 points, Gold at 50,000 and Platinum at 100,000. Redeeming costs 5,000 points.
- **Airport:** gates G1 to G12 cycle through Free, Occupied and Maintenance when clicked. Security waits can be refreshed. Baggage belts toggle between Running and Stopped.

## Customizing the data

All sample data sits at the top of `script.js` in the object `S`:

- `fl`: flights (number, route, times, fare, gate, status, delay and capacity)
- `pax`: passengers
- `crew`: crew roster
- `loy`: loyalty members and points
- `gates`, `sec`, `belts`: airport status

Add or change entries there and reload the page. Seat occupancy for each flight is generated randomly on load. Seats held by the sample passengers are reserved automatically.

## Notes and limitations

- There is no back end. Bookings, status changes and points redemptions exist only in memory.
- Payments, live flight schedules and identity checks are not implemented.
- The theme follows the operating system setting (light or dark).
- The script uses modern JavaScript features (`Object.hasOwn` and `Array.prototype.at`), so use a current browser.
