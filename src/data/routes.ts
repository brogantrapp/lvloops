import routeData from './routes.json';

export interface DrivingRoute {
  id: string;
  name: string;
  area: string;
  start: string;
  end: string;
  description: string;
  roadCharacteristics: string;
  distanceMeters: number;
  durationSeconds: number;
  durationBasis: string;
  geometrySource: string;
  coordinates: [number, number][];
}

interface RouteFeature {
  properties: Omit<DrivingRoute, 'coordinates'>;
  geometry: {
    type: 'LineString';
    coordinates: [number, number][];
  };
}

const features = (routeData as unknown as { features: RouteFeature[] }).features;

export const routes: DrivingRoute[] = features.map(({ properties, geometry }) => ({
  ...properties,
  coordinates: geometry.coordinates,
}));

export function formatMiles(meters: number): string {
  return (meters / 1609.344).toFixed(1);
}

export function formatDuration(seconds: number): string {
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours} hr ${remainder} min` : `${hours} hr`;
}
