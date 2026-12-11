'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { MapDiscovery, MapPin } from '@magobo/shared';
import { MapPin as MapPinIcon } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { GoboCharacter } from '@/components/magobo/gobo-character';
import { LoadingState } from '@/components/magobo/loading-state';
import { ErrorState } from '@/components/magobo/error-state';
import { VerificationBadge } from '@/components/magobo/verification-badge';
import { apiGet } from '@/lib/api-client';
import { cn } from '@/lib/utils';

type KindFilter = 'all' | 'people' | 'gigs';

const CITY_CHIPS = ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba'] as const;

const MAP_BOUNDS = {
  minLat: -17.2,
  maxLat: -9.2,
  minLng: 32.6,
  maxLng: 36.0,
};

const CITY_LABELS = [
  { name: 'Karonga', lat: -9.9333, lng: 33.9333 },
  { name: 'Mzuzu', lat: -11.462, lng: 34.016 },
  { name: 'Lilongwe', lat: -13.9626, lng: 33.7741 },
  { name: 'Salima', lat: -13.78, lng: 34.458 },
  { name: 'Zomba', lat: -15.385, lng: 35.3188 },
  { name: 'Blantyre', lat: -15.7861, lng: 35.0058 },
] as const;

function project(lat: number, lng: number): { left: string; top: string } {
  const left = ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * 100;
  const top = ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * 100;
  return { left: `${left}%`, top: `${top}%` };
}

export function MagoboMap({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const [discovery, setDiscovery] = useState<MapDiscovery | null>(null);
  const [kind, setKind] = useState<KindFilter>('all');
  const [city, setCity] = useState('');
  const [selected, setSelected] = useState<MapPin | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (kind !== 'all') params.set('kind', kind);
    if (city) params.set('city', city);
    const query = params.toString();
    const response = await apiGet<{ map: MapDiscovery }>(`/api/map${query ? `?${query}` : ''}`);
    if (!response.success) {
      setError(response.error.message);
      setLoading(false);
      return;
    }
    setDiscovery(response.data.map);
    setSelected(null);
    setLoading(false);
  }, [kind, city]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const peopleCount = discovery?.pins.filter((pin) => pin.kind === 'PERSON').length ?? 0;
  const gigCount = discovery?.pins.filter((pin) => pin.kind === 'GIG').length ?? 0;

  return (
    <div className={cn('relative overflow-hidden rounded-3xl border', className)}>
      <div className={cn('absolute top-3 right-3 left-3 z-30 flex flex-wrap gap-2', compact && 'sm:max-w-md')}>
        {(['all', 'people', 'gigs'] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setKind(value)}
            className={cn(
              'min-h-11 rounded-full border px-3 text-sm font-medium shadow-sm backdrop-blur',
              kind === value
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background/90 hover:bg-background',
            )}
          >
            {value === 'all' ? 'Avatars & Gobos' : value === 'people' ? 'Avatars' : 'Gobos'}
          </button>
        ))}
        {!compact
          ? CITY_CHIPS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCity((current) => (current === name ? '' : name))}
                className={cn(
                  'min-h-11 rounded-full border px-3 text-sm shadow-sm backdrop-blur',
                  city === name
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-background/90 hover:bg-background',
                )}
              >
                {name}
              </button>
            ))
          : null}
      </div>

      <div
        className={cn(
          'relative w-full overflow-hidden bg-[#d7ebe3]',
          compact ? 'h-80 sm:h-96' : 'h-[70vh] min-h-[28rem]',
        )}
        role="application"
        aria-label="Map of Magobo people and open gigs in Malawi"
      >
        {loading && !discovery ? (
          <div className="bg-background/80 absolute inset-0 z-20 flex items-center justify-center">
            <LoadingState />
          </div>
        ) : null}
        {error && !discovery ? (
          <div className="bg-background/90 absolute inset-0 z-20 flex items-center justify-center p-4">
            <ErrorState description={error} onRetry={load} />
          </div>
        ) : null}
        <svg
          viewBox="0 0 100 140"
          className="absolute inset-0 size-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="100" height="140" fill="#d9efe4" />
          <path
            d="M40 8 C46 14 50 22 48 32 C47 44 52 54 55 62 C60 72 70 82 76 90 C82 100 84 110 80 122 C78 130 74 136 68 138 C58 136 48 128 38 120 C24 110 12 98 9 86 C7 74 14 62 22 50 C28 38 34 24 40 8 Z"
            fill="#3f7a5c"
            opacity="0.35"
          />
          <path
            d="M50 18 C58 28 62 42 64 56 C67 70 72 82 74 92 C68 86 62 74 58 60 C54 44 52 30 50 18 Z"
            fill="#4f9ec4"
            opacity="0.45"
          />
        </svg>

        {CITY_LABELS.map((label) => {
          const position = project(label.lat, label.lng);
          return (
            <span
              key={label.name}
              className="text-foreground/70 pointer-events-none absolute -translate-x-1/2 text-[10px] font-medium sm:text-xs"
              style={{ left: position.left, top: position.top }}
            >
              {label.name}
            </span>
          );
        })}

        {discovery?.pins.map((pin) => {
          const position = project(pin.lat, pin.lng);
          const active = selected?.id === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => setSelected(pin)}
              aria-label={`${pin.kind === 'PERSON' ? 'Person' : 'Gig'}: ${pin.title} in ${pin.city}`}
              className={cn(
                'magobo-pin absolute z-[1] -translate-x-1/2 -translate-y-full',
                pin.kind === 'PERSON' ? 'magobo-pin--person' : 'magobo-pin--gig',
                active && 'magobo-pin--active z-[2]',
              )}
              style={{ left: position.left, top: position.top }}
            >
              {pin.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={pin.photoUrl} alt="" />
              ) : pin.kind === 'PERSON' ? (
                <GoboCharacter config={pin.avatarConfig} className="size-10" title={pin.title} />
              ) : (
                <span>{pin.initials}</span>
              )}
            </button>
          );
        })}
      </div>

      {!loading && discovery && discovery.pins.length === 0 ? (
        <div className="bg-background/95 absolute inset-x-4 bottom-4 z-10 rounded-2xl border p-4 text-sm shadow-lg sm:inset-x-auto sm:right-4 sm:w-80">
          <p className="font-medium">Nobody is on the map here yet</p>
          <p className="text-muted-foreground mt-1">
            Opt in from your profile, or post a gig with a city, to appear nearby.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/profile" className={buttonVariants({ size: 'sm' })}>
              Appear on the map
            </Link>
            <Link href="/gigs/new" className={buttonVariants({ size: 'sm', variant: 'outline' })}>
              Post a Gobo
            </Link>
          </div>
        </div>
      ) : null}

      {selected ? (
        <div className="bg-background absolute inset-x-4 bottom-4 z-20 rounded-2xl border p-4 shadow-xl sm:inset-x-auto sm:left-4 sm:w-96">
          <div className="flex items-start gap-3">
            <div
              className={cn(
                'flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold',
                selected.kind === 'PERSON' ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground',
              )}
            >
              {selected.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={selected.photoUrl} alt="" className="size-full object-cover" />
              ) : selected.kind === 'PERSON' ? (
                <GoboCharacter config={selected.avatarConfig} className="size-12" title={selected.title} />
              ) : (
                selected.initials
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate font-semibold">{selected.title}</p>
                {selected.kycVerified ? <VerificationBadge state="verified" /> : null}
              </div>
              <p className="text-muted-foreground mt-0.5 flex items-center gap-1 text-sm">
                <MapPinIcon className="size-3.5" aria-hidden />
                {selected.city}
                {selected.subtitle ? ` · ${selected.subtitle}` : ''}
              </p>
              {selected.kind === 'PERSON' && selected.averageRating !== null ? (
                <p className="text-muted-foreground mt-1 text-xs">
                  {selected.averageRating.toFixed(1)} / 5 · {selected.reviewCount} reviews
                  {selected.availability ? ` · ${selected.availability.toLowerCase()}` : ''}
                </p>
              ) : null}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={selected.href} className={buttonVariants({ size: 'sm' })}>
              {selected.kind === 'PERSON' ? 'View CV' : 'View Gobo'}
            </Link>
            <button
              type="button"
              className={buttonVariants({ size: 'sm', variant: 'ghost' })}
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}

      <p className="text-muted-foreground pointer-events-none absolute right-3 bottom-3 z-10 hidden rounded-full bg-background/80 px-2 py-1 text-[11px] sm:block">
        {peopleCount} people · {gigCount} gigs · city-level, not live GPS
      </p>
    </div>
  );
}
