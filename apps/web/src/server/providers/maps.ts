/**
 * Maps provider abstraction — Magobo never couples discovery to one vendor.
 * This implementation geocodes known Malawi cities locally and serves OSM tiles.
 * Swap `mapsProvider` for Mapbox/Google/etc. without changing call sites.
 */

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface MapTileConfig {
  center: GeoPoint;
  zoom: number;
  minZoom: number;
  maxZoom: number;
  tileUrl: string;
  attribution: string;
}

export interface MapsProvider {
  geocodeCity(city: string): GeoPoint | null;
  jitter(point: GeoPoint, seed: string): GeoPoint;
  defaultView(): MapTileConfig;
}

const MALAWI_CITIES: Record<string, GeoPoint> = {
  blantyre: { lat: -15.7861, lng: 35.0058 },
  limbe: { lat: -15.8167, lng: 35.05 },
  lilongwe: { lat: -13.9626, lng: 33.7741 },
  mzuzu: { lat: -11.462, lng: 34.016 },
  zomba: { lat: -15.385, lng: 35.3188 },
  kasungu: { lat: -13.0333, lng: 33.4833 },
  mangochi: { lat: -14.4781, lng: 35.2645 },
  karonga: { lat: -9.9333, lng: 33.9333 },
  salima: { lat: -13.78, lng: 34.458 },
  nkhotakota: { lat: -12.927, lng: 34.296 },
  dedza: { lat: -14.377, lng: 34.333 },
  liwonde: { lat: -15.0667, lng: 35.2333 },
  nsanje: { lat: -16.92, lng: 35.27 },
  'nkhata bay': { lat: -11.606, lng: 34.296 },
  thyolo: { lat: -16.067, lng: 35.14 },
  mchinji: { lat: -13.798, lng: 32.88 },
  ntcheu: { lat: -14.82, lng: 34.636 },
  rumphi: { lat: -11.018, lng: 33.857 },
  balaka: { lat: -14.983, lng: 34.95 },
  mulanje: { lat: -16.031, lng: 35.5 },
};

const MALAWI_VIEW: MapTileConfig = {
  center: { lat: -13.25, lng: 34.3 },
  zoom: 7,
  minZoom: 6,
  maxZoom: 12,
  tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
};

/** Neighborhood-scale offset (~3–4 km) so pins never mark a precise address. */
const JITTER_DEGREES = 0.035;

function normalizeCity(city: string): string {
  return city.trim().toLowerCase().replace(/\s+/g, ' ');
}

function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export const mockMapsProvider: MapsProvider = {
  geocodeCity(city) {
    const key = normalizeCity(city);
    if (!key) return null;
    if (MALAWI_CITIES[key]) return MALAWI_CITIES[key];

    const partial = Object.entries(MALAWI_CITIES).find(
      ([name]) => key.includes(name) || name.includes(key),
    );
    return partial?.[1] ?? null;
  },

  jitter(point, seed) {
    const hash = hashSeed(seed);
    const latOffset = ((hash % 1000) / 1000 - 0.5) * 2 * JITTER_DEGREES;
    const lngOffset = (((hash / 1000) % 1000) / 1000 - 0.5) * 2 * JITTER_DEGREES;
    return {
      lat: Number((point.lat + latOffset).toFixed(5)),
      lng: Number((point.lng + lngOffset).toFixed(5)),
    };
  },

  defaultView() {
    return { ...MALAWI_VIEW, center: { ...MALAWI_VIEW.center } };
  },
};

export const mapsProvider: MapsProvider = mockMapsProvider;
