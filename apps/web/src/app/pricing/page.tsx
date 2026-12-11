'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  BILLING_MOCK_DISCLAIMER,
  SUBSCRIPTION_PLANS,
  SUBSCRIPTION_PLANS_COPY,
  type PublicSubscription,
  type SubscriptionPlanId,
} from '@magobo/shared';
import { Button } from '@/components/ui/button';
import { apiGet, apiPost } from '@/lib/api-client';
import { formatMinorCurrency } from '@/lib/format-money';
import { useCurrentUser } from '@/lib/use-current-user';
import { cn } from '@/lib/utils';

export default function PricingPage() {
  const { user } = useCurrentUser();
  const [current, setCurrent] = useState<PublicSubscription | null>(null);
  const [saving, setSaving] = useState<SubscriptionPlanId | null>(null);

  const load = useCallback(async () => {
    const response = await apiGet<{
      subscription: PublicSubscription | null;
    }>('/api/subscription');
    if (response.success) setCurrent(response.data.subscription);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  async function pick(plan: SubscriptionPlanId) {
    if (!user) {
      toast.error('Log in first to choose a plan.');
      return;
    }
    setSaving(plan);
    const response = await apiPost<{ subscription: PublicSubscription }>('/api/subscription', { plan });
    setSaving(null);
    if (!response.success) {
      toast.error(response.error.message);
      return;
    }
    setCurrent(response.data.subscription);
    toast.success('Plan saved. Magobo is not charging you yet.');
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">Tiers</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Plans for luso and ukatswiri</h1>
        <p className="text-muted-foreground mt-3 text-sm sm:text-base">
          Magobo is subscription + ads, not a cut of your Gobo (yet). A Form 4 tutor on Moyo sits next to a PhD
          on Ukatswiri — the difference is visibility, not permission to work.
        </p>
        <p className="text-muted-foreground mt-3 text-xs">{BILLING_MOCK_DISCLAIMER}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SUBSCRIPTION_PLANS.map((id) => {
          const plan = SUBSCRIPTION_PLANS_COPY[id];
          const active = current?.plan === id;
          return (
            <article
              key={id}
              className={cn('flex flex-col rounded-2xl border p-5', active && 'border-primary bg-accent/40')}
            >
              <p className="text-sm font-semibold">{plan.name}</p>
              <p className="mt-2 text-2xl font-semibold">
                {plan.priceMinor === 0 ? 'Free' : `${formatMinorCurrency(plan.priceMinor)}/mo`}
              </p>
              <p className="text-muted-foreground mt-2 flex-1 text-sm">{plan.tagline}</p>
              <ul className="mt-4 space-y-1 text-sm">
                {plan.perks.map((perk) => (
                  <li key={perk}>· {perk}</li>
                ))}
              </ul>
              <Button className="mt-5" variant={active ? 'secondary' : 'default'} disabled={saving === id} onClick={() => pick(id)}>
                {active ? 'Current plan' : saving === id ? 'Saving…' : 'Choose'}
              </Button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
