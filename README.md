# Qatar Drone Zones

An unofficial map of the four areas where Qatar's Ministry of Interior allows drone flying (from 29 September 2026), with a 100 m safety margin inside each edge. It checks your location, the allowed hours (sunrise to 9:00 AM and 2:00 PM to sunset) and your planned height, and lists photo spots in each zone.

- The zone edges are traced by hand from the ministry's maps (https://moi.gov.qa/Drone.pdf) and can be off by a few hundred metres. The Metrash app is the official reference.
- Satellite imagery: Esri, Maxar, Earthstar Geographics.
- Spot photos: Alex Sergeev via Wikimedia Commons, CC BY-SA 3.0.

Hosted with GitHub Pages: open `index.html` and allow location to check where you are.

## How the code is organised

No build step: GitHub Pages serves the files as they are. Every file is kept under 300 lines.

| Folder | What is in it |
|---|---|
| `index.html` | Loads the styles and scripts, with one empty `#app` box. The page itself is built by JS components. |
| `css/` | `tokens.css` colours and fonts · `quiz.css` status banner and quiz · `planner.css` planner, install button and offline notice · `layout.css` phone / tablet / laptop layouts · `places.css` page tabs and the allowed-places page · `panels.css` verdict, buttons, checklist, rules · `spots.css` spot cards and share panel · `map.css` map and labels. |
| `js/main.js` | Entry point: mounts the components, starts the map, connects the modules. |
| `js/components/` | The page's building blocks, each a function that returns its HTML: `app.js` (puts the page together), `header.js`, `nav.js` (page tabs), `places-view.js` (allowed-places page and zone tabs), `verdict-card.js`, `map-panel.js`, `panels.js` (checklist and rules), `quiz-panel.js`, `planner-panel.js`, `status-banner.js`, `fold.js` (reusable fold-out panel), `spot-card.js`, `share-panel.js`. Text uses `data-t` keys so switching language doesn't rebuild the page. |
| `js/` | `state.js` location and events · `i18n.js` + `strings/` Arabic and English text · `geo.js` inside-zone and distance maths · `qatar-time.js` flying hours · `weather.js` wind and dust · `drone.js` "your drone" wind limit · `planner.js` + `ics.js` flight planner and calendar file · `pwa.js` install and offline · `verdict.js` the "can I fly?" card · `location.js` GPS, map tap, pasted coordinates · `checklist.js` · `quiz.js` practice quiz · `router.js` the two pages (`#home`, `#places/<zone>`; the map moves between them) · `spots.js` and `share.js` (zone tabs, spot cards, buttons) · `util.js`. |
| `js/map/` | `base.js` map, imagery and zones (`initMap()`) · `sun.js` sunrise and sunset directions · `markers.js` spot pins and your position. |
| `data/` | Content to edit: `status.js` (the banner: set `level` to `ok`, `warn` or `bad` and change `updated` when the rules change; `bad` also turns every verdict to "don't fly"), `quiz.js`, `drones.js` (drone sizes and their wind limits), `zones.js`, `spots.js`, `checklist.js`, `rules.js`, `places.js`, `footer.js`, `imagery.js`. |
| `sw.js`, `manifest.webmanifest`, `icons/` | Install to the home screen and offline use. The service worker loads files from the network when online (so updates show at once) and falls back to its saved copy offline. Satellite tiles you have viewed are kept (up to 400). Weather is never cached. |
| `vendor/` | Leaflet's stylesheet. Leaflet and SunCalc load from a CDN. |

Layouts: phones (under 700 px) show one column with the map under the verdict; tablets (700 to 1099 px) put the verdict beside the map and show spot cards in two columns; laptops (1100 px and up) keep the map fixed beside a scrolling column.

To test locally, serve the folder (ES modules don't load from `file://`): `python3 -m http.server` then open http://localhost:8000.

## Offline and install

On Android and desktop Chrome an "Install the app" button appears in the header; on iPhone the page shows how to use Share → Add to Home Screen. After one visit with internet, the app opens without signal: the map (bundled imagery), zone check, GPS, flying hours, sun directions, planner, checklist and quiz all work. Weather needs a connection.
