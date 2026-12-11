import type { NextRequest } from 'next/server';
import { choosePlanSchema } from '@magobo/shared';
import { ok, withErrorHandling } from '@/server/api-response';
import { UnauthenticatedError } from '@/server/errors';
import { requireAuth } from '@/server/auth/guards';
import { parseOrThrow } from '@/server/validate';
import { choosePlan, getSubscription, listPublicPlans } from '@/server/services/subscription.service';

export const GET = withErrorHandling(async (request: NextRequest) => {
  const catalog = listPublicPlans();
  try {
    const { user } = await requireAuth(request);
    const subscription = await getSubscription(user.id);
    return ok({ ...catalog, subscription });
  } catch (error) {
    if (error instanceof UnauthenticatedError) {
      return ok({ ...catalog, subscription: null });
    }
    throw error;
  }
});

export const POST = withErrorHandling(async (request: NextRequest) => {
  const { user } = await requireAuth(request);
  const input = parseOrThrow(choosePlanSchema, await request.json());
  const subscription = await choosePlan(user.id, input);
  return ok({ subscription }, 'Plan saved. You will not be charged yet.');
});
