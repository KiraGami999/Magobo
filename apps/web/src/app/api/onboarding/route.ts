import type { NextRequest } from 'next/server';
import { goboOnboardingSchema } from '@magobo/shared';
import { ok, withErrorHandling } from '@/server/api-response';
import { requireAuth } from '@/server/auth/guards';
import { parseOrThrow } from '@/server/validate';
import { completeGoboOnboarding } from '@/server/services/profile.service';

export const POST = withErrorHandling(async (request: NextRequest) => {
  const { user } = await requireAuth(request);
  const input = parseOrThrow(goboOnboardingSchema, await request.json());
  const userProfile = await completeGoboOnboarding(user, input);
  return ok({ userProfile }, 'Your Gobo avatar is ready.');
});
