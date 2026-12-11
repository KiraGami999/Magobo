export type MapPinKind = 'PERSON' | 'GIG';

export interface MapViewConfig {
  center: { lat: number; lng: number };
  zoom: number;
  minZoom: number;
  maxZoom: number;
  tileUrl: string;
  attribution: string;
}

export interface MapPin {
  id: string;
  kind: MapPinKind;
  title: string;
  subtitle: string | null;
  href: string;
  city: string;
  /** City-level, jittered coordinates — never a precise home or job-site GPS. */
  lat: number;
  lng: number;
  photoUrl: string | null;
  initials: string;
  kycVerified: boolean;
  availability: string | null;
  averageRating: number | null;
  reviewCount: number | null;
  avatarStyle: string | null;
  avatarConfig: {
    skin: string;
    hair: string;
    hairColor: string;
    face: string;
    outfit: string;
    accessory: string;
  } | null;
  expertiseLevel: string | null;
  headline: string | null;
  sponsored: boolean;
}

export interface MapDiscovery {
  view: MapViewConfig;
  pins: MapPin[];
}
