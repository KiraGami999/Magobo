import type { AvatarCharacterConfig } from '../constants/avatar';
import type { SubscriptionPlanId } from '../constants/gobo';

export interface PublicSubscription {
  plan: SubscriptionPlanId;
  status: 'ACTIVE' | 'CANCELED';
  currentPeriodEnd: string | null;
  billingMocked: boolean;
}

export interface PersonCard {
  userId: string;
  fullName: string;
  headline: string | null;
  city: string | null;
  photoUrl: string | null;
  avatarStyle: string;
  avatarConfig: AvatarCharacterConfig;
  expertiseLevel: string;
  educationNote: string | null;
  skills: string[];
  averageRating: number;
  reviewCount: number;
  completedGigsCount: number;
  kycVerified: boolean;
  plan: SubscriptionPlanId;
  sponsored: boolean;
  mapVisible: boolean;
}
