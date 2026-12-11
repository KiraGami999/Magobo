import 'server-only';
import { prisma } from '@magobo/db';
import type { MapDiscovery, MapPinsQuery } from '@magobo/shared';
import { mapsProvider } from '@/server/providers/maps';
import { toGigMapPin, toPersonMapPin } from '@/server/serializers/map';

const MAX_PINS = 200;

function hasCity(city: string | null | undefined): city is string {
  return Boolean(city && city.trim().length > 0);
}

export async function listMapPins(query: MapPinsQuery): Promise<MapDiscovery> {
  const view = mapsProvider.defaultView();
  const cityFilter = query.city?.trim();
  const includePeople = query.kind === 'all' || query.kind === 'people';
  const includeGigs = query.kind === 'all' || query.kind === 'gigs';

  const [people, gigs] = await Promise.all([
    includePeople
      ? prisma.user.findMany({
          where: {
            deletedAt: null,
            status: 'ACTIVE',
            userProfile: {
              mapVisible: true,
              locationCity: cityFilter
                ? { equals: cityFilter, mode: 'insensitive' }
                : { not: null },
            },
          },
          select: {
            id: true,
            fullName: true,
            userProfile: {
              select: {
                locationCity: true,
                photoStorageKey: true,
                availability: true,
                averageRating: true,
                reviewCount: true,
                skills: true,
                headline: true,
                expertiseLevel: true,
                avatarStyle: true,
                avatarConfig: true,
                categories: { include: { category: true }, take: 1 },
              },
            },
            kycCase: { select: { status: true } },
            subscription: { select: { plan: true, status: true } },
          },
          take: MAX_PINS,
          orderBy: { updatedAt: 'desc' },
        })
      : Promise.resolve([]),
    includeGigs
      ? prisma.gig.findMany({
          where: {
            deletedAt: null,
            status: 'RECEIVING_PROPOSALS',
            locationCity: cityFilter
              ? { equals: cityFilter, mode: 'insensitive' }
              : { not: null },
          },
          select: {
            id: true,
            title: true,
            locationCity: true,
            category: { select: { name: true } },
            featuredUntil: true,
            owner: {
              select: {
                kycCase: { select: { status: true } },
                subscription: { select: { plan: true, status: true } },
              },
            },
          },
          take: MAX_PINS,
          orderBy: { publishedAt: 'desc' },
        })
      : Promise.resolve([]),
  ]);

  const personPins = people.flatMap((person) => {
    const city = person.userProfile?.locationCity;
    if (!hasCity(city)) return [];
    const point = mapsProvider.geocodeCity(city);
    if (!point) return [];
    const jittered = mapsProvider.jitter(point, `person:${person.id}`);
    const skillHint =
      person.userProfile?.categories[0]?.category.name ?? person.userProfile?.skills[0] ?? null;

    return [
      toPersonMapPin({
        userId: person.id,
        fullName: person.fullName,
        city,
        lat: jittered.lat,
        lng: jittered.lng,
        hasPhoto: Boolean(person.userProfile?.photoStorageKey),
        kycVerified: person.kycCase?.status === 'VERIFIED',
        availability: person.userProfile?.availability ?? null,
        averageRating: person.userProfile?.averageRating ?? 0,
        reviewCount: person.userProfile?.reviewCount ?? 0,
        skillHint,
        avatarStyle: person.userProfile?.avatarStyle ?? 'NYANJA',
        avatarConfig: person.userProfile?.avatarConfig,
        expertiseLevel: person.userProfile?.expertiseLevel ?? 'LEARNING',
        headline: person.userProfile?.headline ?? null,
        sponsored: person.subscription?.status === 'ACTIVE' && person.subscription.plan !== 'FREE',
      }),
    ];
  });

  const gigPins = gigs.flatMap((gig) => {
    if (!hasCity(gig.locationCity)) return [];
    const point = mapsProvider.geocodeCity(gig.locationCity);
    if (!point) return [];
    const jittered = mapsProvider.jitter(point, `gig:${gig.id}`);

    return [
      toGigMapPin({
        gigId: gig.id,
        title: gig.title,
        categoryName: gig.category.name,
        city: gig.locationCity,
        lat: jittered.lat,
        lng: jittered.lng,
        kycVerified: gig.owner.kycCase?.status === 'VERIFIED',
        sponsored:
          (gig.featuredUntil !== null && gig.featuredUntil > new Date()) ||
          (gig.owner.subscription?.status === 'ACTIVE' && gig.owner.subscription.plan !== 'FREE'),
      }),
    ];
  });

  const pins = [...personPins, ...gigPins].sort((a, b) => Number(b.sponsored) - Number(a.sponsored));

  return {
    view,
    pins: pins.slice(0, MAX_PINS),
  };
}
