import { z } from 'zod';
import { AVATAR_STYLES, EXPERTISE_LEVELS, SUBSCRIPTION_PLANS } from '../constants/gobo';
import { paginationSchema } from './common';
import { avatarCharacterSchema } from './avatar';

export const expertiseLevelSchema = z.enum(EXPERTISE_LEVELS);
export const avatarStyleSchema = z.enum(AVATAR_STYLES);
export const subscriptionPlanSchema = z.enum(SUBSCRIPTION_PLANS);

export const goboOnboardingSchema = z.object({
  headline: z.string().trim().min(4).max(120),
  city: z.string().trim().min(2).max(120),
  skills: z.array(z.string().trim().min(1).max(80)).min(1).max(12),
  expertiseLevel: expertiseLevelSchema,
  educationNote: z.string().trim().max(160).optional(),
  avatarStyle: avatarStyleSchema,
  avatarConfig: avatarCharacterSchema.optional(),
  mapVisible: z.boolean().default(true),
});

export type GoboOnboardingInput = z.infer<typeof goboOnboardingSchema>;

export const choosePlanSchema = z.object({
  plan: subscriptionPlanSchema,
});

export type ChoosePlanInput = z.infer<typeof choosePlanSchema>;

export const discoverPeopleSchema = paginationSchema.extend({
  q: z.string().trim().max(120).optional(),
  city: z.string().trim().max(120).optional(),
  expertise: expertiseLevelSchema.optional(),
  skill: z.string().trim().max(80).optional(),
});

export type DiscoverPeopleInput = z.infer<typeof discoverPeopleSchema>;
