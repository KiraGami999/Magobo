import { describe, expect, it } from 'vitest';
import { mockMapsProvider } from '@/server/providers/maps';
import { initialsFromName } from '@/server/serializers/map';
import { mapPinsQuerySchema } from '@magobo/shared';

describe('mapsProvider', () => {
  it('geocodes known Malawi cities case-insensitively', () => {
    const lilongwe = mockMapsProvider.geocodeCity('Lilongwe');
    expect(lilongwe).toEqual({ lat: -13.9626, lng: 33.7741 });
    expect(mockMapsProvider.geocodeCity('  BLANTYRE ')).toEqual({ lat: -15.7861, lng: 35.0058 });
  });

  it('returns null for unknown cities instead of inventing coordinates', () => {
    expect(mockMapsProvider.geocodeCity('Atlantis')).toBeNull();
    expect(mockMapsProvider.geocodeCity('')).toBeNull();
  });

  it('jitters stably per seed and stays near the city centroid', () => {
    const city = mockMapsProvider.geocodeCity('Mzuzu');
    expect(city).not.toBeNull();
    const first = mockMapsProvider.jitter(city!, 'person:abc');
    const second = mockMapsProvider.jitter(city!, 'person:abc');
    const other = mockMapsProvider.jitter(city!, 'person:xyz');

    expect(first).toEqual(second);
    expect(first).not.toEqual(other);
    expect(Math.abs(first.lat - city!.lat)).toBeLessThan(0.04);
    expect(Math.abs(first.lng - city!.lng)).toBeLessThan(0.04);
  });
});

describe('mapPinsQuerySchema', () => {
  it('defaults to all pins', () => {
    const result = mapPinsQuerySchema.parse({});
    expect(result.kind).toBe('all');
  });

  it('rejects unknown kinds', () => {
    expect(mapPinsQuerySchema.safeParse({ kind: 'friends' }).success).toBe(false);
  });
});

describe('initialsFromName', () => {
  it('uses first and last initials', () => {
    expect(initialsFromName('Ada Banda')).toBe('AB');
    expect(initialsFromName('Tamara')).toBe('TA');
  });
});
