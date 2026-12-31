import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import type { DrivingRoute } from '../data/routes';
import { ResetIcon } from './Icons';

const REGION_BOUNDS = L.latLngBounds([40.2, -75.9], [40.95, -75.0]);

interface RouteMapProps {
  route: DrivingRoute | null;
}

function routeLatLngs(route: DrivingRoute): L.LatLngExpression[] {
  return route.coordinates.map(([lng, lat]) => [lat, lng]);
}

function endpointIcon(): L.DivIcon {
  return L.divIcon({
    className: 'route-endpoint-icon',
    html: '<div class="endpoint-pair"><span class="endpoint endpoint--start">S</span><span class="endpoint endpoint--finish">F</span></div>',
    iconSize: [48, 26],
    iconAnchor: [24, 13],
  });
}

export default function RouteMap({ route }: RouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [map, setMap] = useState<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const leafletMap = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: false,
      preferCanvas: true,
      zoomSnap: 0.25,
      minZoom: 7,
      maxZoom: 18,
    });

    L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(leafletMap);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 20,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(leafletMap);
    L.control.zoom({ position: 'bottomright' }).addTo(leafletMap);
    leafletMap.fitBounds(REGION_BOUNDS, { padding: [24, 24], animate: false });

    mapRef.current = leafletMap;
    setMap(leafletMap);

    return () => {
      leafletMap.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!map) return;

    const routeLayer = L.layerGroup().addTo(map);

    if (!route) {
      map.fitBounds(REGION_BOUNDS, { padding: [24, 24], animate: false });
      return () => {
        routeLayer.remove();
      };
    }

    const latLngs = routeLatLngs(route);
    L.polyline(latLngs, {
      color: '#08090A',
      weight: 10,
      opacity: 0.9,
      lineCap: 'round',
      lineJoin: 'round',
      interactive: false,
    }).addTo(routeLayer);
    L.polyline(latLngs, {
      color: '#E63946',
      weight: 4,
      opacity: 1,
      lineCap: 'round',
      lineJoin: 'round',
      interactive: false,
    }).addTo(routeLayer);

    const start = latLngs[0];
    L.marker(start, { icon: endpointIcon(), keyboard: true, title: `${route.name} start and finish` })
      .addTo(routeLayer)
      .bindTooltip(`Start & finish · ${route.start}`, {
        direction: 'top',
        offset: [0, -12],
        className: 'route-tooltip',
      });

    map.fitBounds(L.latLngBounds(latLngs), { padding: [56, 56], maxZoom: 13, animate: false });

    return () => {
      routeLayer.remove();
    };
  }, [map, route]);

  function resetView() {
    if (!mapRef.current) return;
    const bounds = route ? L.latLngBounds(routeLatLngs(route)) : REGION_BOUNDS;
    mapRef.current.fitBounds(bounds, { padding: [48, 48], maxZoom: 13, animate: false });
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-charcoal">
      <div ref={containerRef} className="h-full w-full" aria-label="Interactive Lehigh Valley route map" />

      <div className="pointer-events-none absolute left-4 top-4 z-[400] rounded-md border border-white/10 bg-[#111315]/90 px-3 py-2 shadow-lg backdrop-blur-sm sm:left-5 sm:top-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white">Lehigh Valley</p>
        <p className="mt-0.5 text-[10px] text-zinc-400">Pennsylvania · Route map</p>
      </div>

      <button
        type="button"
        onClick={resetView}
        className="absolute right-4 top-4 z-[400] flex items-center gap-2 rounded-md border border-white/10 bg-[#1B1E21]/95 px-3 py-2 text-xs font-medium text-zinc-200 shadow-lg transition-colors hover:border-white/25 hover:text-white sm:right-5 sm:top-5"
        aria-label={route ? 'Reset view to selected route' : 'Reset view to Lehigh Valley'}
      >
        <ResetIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Reset view</span>
      </button>

      <div className="pointer-events-none absolute bottom-12 left-4 z-[400] flex items-center gap-4 rounded-md border border-white/10 bg-[#111315]/90 px-3 py-2 text-[10px] text-zinc-300 shadow-lg backdrop-blur-sm sm:bottom-12 sm:left-5">
        {route ? (
          <>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-5 rounded-full bg-accent" />
              Selected route
            </span>
            <span className="flex items-center gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full border border-white/70 bg-panel text-[8px] font-bold text-white">S</span>
              Start / finish
            </span>
          </>
        ) : (
          <span>Choose a loop to trace its road</span>
        )}
      </div>
    </div>
  );
}
