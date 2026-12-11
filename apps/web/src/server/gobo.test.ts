import { describe, expect, it } from 'vitest';
import {
  choosePlanSchema,
  goboOnboardingSchema,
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
