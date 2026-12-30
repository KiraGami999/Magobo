import { describe, expect, it } from 'vitest';
import {
  choosePlanSchema,
  DEFAULT_AVATAR_CONFIG,
  goboOnboardingSchema,
  parseAvatarConfig,
  PLAN_RANK,
  SUBSCRIPTION_PLANS_COPY,
} from '@magobo/shared';

describe('goboOnboardingSchema', () => {
  it('accepts a Malawian avatar CV', () => {
    const result = goboOnboardingSchema.safeParse({
      headline: 'MSCE maths tutor · Ndirande',
      city: 'Blantyre',
      skills: ['Tutoring'],
      expertiseLevel: 'LUSO',
      avatarStyle: 'CHIMANGA',
      mapVisible: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejects an empty CV line', () => {
    const result = goboOnboardingSchema.safeParse({
      headline: 'Hi',
      city: 'Lilongwe',
      skills: ['Tutoring'],
      expertiseLevel: 'UKATSWIRI',
      avatarStyle: 'MKAKA',
    });
    expect(result.success).toBe(false);
  });
});

describe('parseAvatarConfig', () => {
  it('fills new character fields on older six-field configs', () => {
    const parsed = parseAvatarConfig({
      skin: 'DEEP',
      hair: 'AFRO',
      hairColor: 'BLACK',
      face: 'SMILE',
      outfit: 'JERSEY',
      accessory: 'CAP',
    });
    expect(parsed.hair).toBe('AFRO');
    expect(parsed.eyes).toBe(DEFAULT_AVATAR_CONFIG.eyes);
    expect(parsed.faceShape).toBe(DEFAULT_AVATAR_CONFIG.faceShape);
    expect(parsed.outfitColor).toBe(DEFAULT_AVATAR_CONFIG.outfitColor);
  });
});

describe('subscription plans', () => {
  it('ranks ukatswiri above free for ads', () => {
    expect(PLAN_RANK.UKATSWIRI).toBeGreaterThan(PLAN_RANK.FREE);
    expect(SUBSCRIPTION_PLANS_COPY.FREE.priceMinor).toBe(0);
  });

  it('accepts a plan choice', () => {
    expect(choosePlanSchema.safeParse({ plan: 'LUSO' }).success).toBe(true);
    expect(choosePlanSchema.safeParse({ plan: 'GOLD' }).success).toBe(false);
  });
});
