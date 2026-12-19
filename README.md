# SR CABS — Premium Tourist Cab Service Website

A responsive, multi-page website for SR CABS / SR GROUPS4U, built with HTML5, CSS3 and vanilla JavaScript. No build step or frontend framework is required.

## Run locally

From this directory, start any static web server, for example:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/index.html`. Use a local server rather than opening files directly so the shared SVG icon sprite loads consistently.

## Pages

- `index.html` — complete homepage, booking form, services, real fleet, tariff, sample testimonials and contact CTA
- `about.html` — company profile and service principles
- `services.html` — six service categories and enquiry links
- `fleet.html` — authentic Dzire and Ertiga galleries with category filters
- `blog.html` — expandable Chennai travel guides
- `contact.html` — business details, map link and WhatsApp contact form
- `booking.html` — detailed one-way, round-trip and outstation enquiry form
- `login.html`, `register.html` — explicitly labelled frontend demonstrations; no authentication
- `dashboard.html` — customer dashboard demonstration with sample itinerary download
- `admin-dashboard.html` — admin demonstration with fictional records, local status controls, search and CSV export
- `404.html` — custom error page

## Booking behaviour

Forms validate required fields, Indian mobile numbers, future travel dates, return-date order, passenger limits and password rules where relevant. Valid booking, contact and tariff actions prepare a WhatsApp message to SR Cabs at +91 98401 08472. WhatsApp sends the message only after the user taps Send. The website never presents an enquiry as a confirmed booking; availability and final quotations are confirmed by the operator.

The newsletter interface is also a frontend demonstration. It saves the entered email only in the current browser's local storage and does not transmit a subscription.

## Content and assets

- The original SR GROUPS4U logo and all six authentic client vehicle photographs are included as WebP images.
- The original client tariff image is available in an accessible modal on the homepage.
- Hero and service atmosphere images were generated for this project; they are not presented as confirmed fleet vehicles.
- Only the photographed Dzire and Ertiga are presented as confirmed fleet models. Etios and Innova remain tariff-category names only.
- Local fonts and animation libraries are bundled; the site makes no required third-party asset requests.

See `CREDITS.md` for asset and library notices.
