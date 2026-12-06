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
| `index.html` | The page skeleton only (header, verdict card, map, checklist, rules). |
| `css/` | `tokens.css` colours and fonts · `layout.css` phone / tablet / laptop layouts · `panels.css` verdict, buttons, checklist, rules · `spots.css` spot cards and share panel · `map.css` map and labels. |
| `js/main.js` | Entry point that connects the modules. |
| `js/` | `state.js` location and events · `i18n.js` + `strings/` Arabic and English text · `geo.js` inside-zone and distance maths · `qatar-time.js` flying hours · `weather.js` wind and dust · `verdict.js` the "can I fly?" card · `location.js` GPS, map tap, pasted coordinates · `checklist.js` · `spots.js` · `share.js` · `util.js`. |
| `js/map/` | `base.js` map, imagery and zones · `sun.js` sunrise and sunset directions · `markers.js` spot pins and your position. |
| `data/` | Content to edit: `zones.js`, `spots.js`, `checklist.js`, `rules.js`, `places.js`, `footer.js`, `imagery.js`. |
| `vendor/` | Leaflet's stylesheet. Leaflet and SunCalc load from a CDN. |

Layouts: phones (under 700 px) show one column with the map under the verdict; tablets (700 to 1099 px) put the verdict beside the map and show spot cards in two columns; laptops (1100 px and up) keep the map fixed beside a scrolling column.

To test locally, serve the folder (ES modules don't load from `file://`): `python3 -m http.server` then open http://localhost:8000.
