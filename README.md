# LV Loops

LV Loops is a small, responsive route-discovery website for potential recreational driving loops around the Lehigh Valley, Pennsylvania.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

The app uses React, Vite, TypeScript, Tailwind CSS, Leaflet, and OpenStreetMap standard tiles with a CSS night treatment. It has no accounts, saved routes, API keys, or runtime routing API.

## Route data

`src/data/routes.json` is a GeoJSON `FeatureCollection` containing six closed `LineString` routes. The geometry is stored in the project, so selecting a route does not require a routing service.

The source polylines in `scripts/prepare_routes.py` were prepared from the OSRM road network using public-road waypoints. The script uses only the Python standard library and can regenerate the static JSON:

```bash
python3 scripts/prepare_routes.py
```

Distances are calculated with the haversine formula from the saved coordinates. Driving durations are explicitly estimates using a 30 mph average and exclude traffic and stops. Road surface conditions are not verified; these are potential recreational drives, not turn-by-turn navigation or street-racing circuits. Drivers should follow posted speeds and check local conditions.

Map attribution: © OpenStreetMap contributors.
