import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { PublicGig } from '@magobo/shared';
import { PROJECT_GIG_STATUSES } from '@magobo/shared';
import { VerificationBadge } from '@/components/magobo/verification-badge';
import { formatGigBudget } from '@/lib/format-money';
import { cn } from '@/lib/utils';

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function GigCard({ gig }: { gig: PublicGig }) {
  const location = [gig.location.city, gig.location.country].filter(Boolean).join(', ') || 'Flexible';
  const isProject = PROJECT_GIG_STATUSES.includes(gig.status as (typeof PROJECT_GIG_STATUSES)[number]);
  const href = isProject ? `/projects/${gig.id}` : `/gigs/${gig.id}`;
  const budget = formatGigBudget(gig.budget.minMinor, gig.budget.maxMinor, gig.budget.currency);
  const open = gig.status === 'RECEIVING_PROPOSALS';

  return (
    <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-md">
      <div className="from-primary/15 to-accent flex h-28 items-end bg-gradient-to-br p-4">
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase">
          {gig.category.name}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          <span className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold">
            {initials(gig.owner.fullName)}
          </span>
          <p className="flex min-w-0 items-center gap-1 truncate text-sm">
            {gig.owner.fullName}
            {gig.owner.kycVerified ? <VerificationBadge state="verified" /> : null}
          </p>
          {gig.sponsored ? (
            <span className="bg-accent text-primary ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase">
              Ad
            </span>
          ) : null}
        </div>
        <h3 className="mt-3 line-clamp-2 text-base leading-snug font-semibold group-hover:underline">{gig.title}</h3>
        <p className="text-muted-foreground mt-2 line-clamp-2 flex-1 text-sm">{gig.description}</p>
        <div className="text-muted-foreground mt-4 flex items-center gap-1 text-xs">
          <MapPin className="size-3.5" aria-hidden="true" />
          {location}
        </div>
        <div className="mt-3 flex items-end justify-between gap-2 border-t pt-3">
          <p className="text-sm font-semibold">{budget === '—' ? 'Budget on request' : `From ${budget}`}</p>
          <span className={cn('text-xs font-medium', open ? 'text-primary' : 'text-muted-foreground')}>
            {open ? 'Open' : gig.status.replaceAll('_', ' ')}
          </span>
        </div>
      </div>
    </Link>
  );
}
