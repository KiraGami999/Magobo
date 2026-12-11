import 'server-only';
import { prisma } from '@magobo/db';
import {
  BILLING_MOCK_DISCLAIMER,
  PLAN_RANK,
  SUBSCRIPTION_PLANS_COPY,
  type ChoosePlanInput,
  type PublicSubscription,
  type SubscriptionPlanId,
} from '@magobo/shared';

const PERIOD_MS = 30 * 24 * 60 * 60 * 1000;

async function getOrCreate(userId: string) {
  const existing = await prisma.subscription.findUnique({ where: { userId } });
  if (existing) return existing;
  return prisma.subscription.create({ data: { userId, plan: 'FREE', billingMocked: true } });
}

export function toPublicSubscription(row: {
  plan: SubscriptionPlanId;
  status: 'ACTIVE' | 'CANCELED';
  currentPeriodEnd: Date | null;
  billingMocked: boolean;
}): PublicSubscription {
  return {
    plan: row.plan,
    status: row.status,
    currentPeriodEnd: row.currentPeriodEnd?.toISOString() ?? null,
    billingMocked: row.billingMocked,
  };
}

export async function getSubscription(userId: string): Promise<PublicSubscription> {
  const row = await getOrCreate(userId);
  return toPublicSubscription(row);
}

export async function choosePlan(userId: string, input: ChoosePlanInput): Promise<PublicSubscription> {
  await getOrCreate(userId);
  const periodEnd = input.plan === 'FREE' ? null : new Date(Date.now() + PERIOD_MS);
  const row = await prisma.subscription.update({
    where: { userId },
    data: {
      plan: input.plan,
      status: 'ACTIVE',
      currentPeriodEnd: periodEnd,
      billingMocked: true,
    },
  });
  return toPublicSubscription(row);
}

export function listPublicPlans() {
  return {
    disclaimer: BILLING_MOCK_DISCLAIMER,
    plans: (Object.keys(SUBSCRIPTION_PLANS_COPY) as SubscriptionPlanId[]).map((id) => ({
      id,
      rank: PLAN_RANK[id],
      ...SUBSCRIPTION_PLANS_COPY[id],
    })),
  };
}
