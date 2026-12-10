import type { MapPin } from '@magobo/shared';
import { buildPhotoUrl } from './profile';

export function initialsFromName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

export function toPersonMapPin(input: {
  userId: string;
  fullName: string;
  city: string;
  lat: number;
  lng: number;
  hasPhoto: boolean;
  kycVerified: boolean;
  availability: string | null;
  averageRating: number;
  reviewCount: number;
  skillHint: string | null;
}): MapPin {
  return {
    id: `person:${input.userId}`,
    kind: 'PERSON',
    title: input.fullName,
    subtitle: input.skillHint,
    href: `/users/${input.userId}`,
    city: input.city,
    lat: input.lat,
    lng: input.lng,
    photoUrl: buildPhotoUrl(input.userId, input.hasPhoto),
    initials: initialsFromName(input.fullName),
    kycVerified: input.kycVerified,
    availability: input.availability,
    averageRating: input.averageRating,
    reviewCount: input.reviewCount,
  };
}

export function toGigMapPin(input: {
  gigId: string;
  title: string;
  categoryName: string;
  city: string;
  lat: number;
  lng: number;
  kycVerified: boolean;
}): MapPin {
  return {
    id: `gig:${input.gigId}`,
    kind: 'GIG',
    title: input.title,
    subtitle: input.categoryName,
    href: `/gigs/${input.gigId}`,
    city: input.city,
    lat: input.lat,
    lng: input.lng,
    photoUrl: null,
    initials: 'G',
    kycVerified: input.kycVerified,
    availability: null,
    averageRating: null,
    reviewCount: null,
  };
}
