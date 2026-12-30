'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  EXPERTISE_COPY,
  EXPERTISE_LEVELS,
  SUBSCRIPTION_PLANS_COPY,
  type ExpertiseLevel,
  type PaginatedResult,
  type PersonCard,
} from '@magobo/shared';
import { buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GoboAvatar } from '@/components/magobo/gobo-avatar';
import { VerificationBadge } from '@/components/magobo/verification-badge';
import { LoadingState } from '@/components/magobo/loading-state';
import { ErrorState } from '@/components/magobo/error-state';
import { EmptyState } from '@/components/magobo/empty-state';
import { apiGet } from '@/lib/api-client';
import { cn } from '@/lib/utils';
import { initialsFromName } from '@/components/magobo/gobo-avatar';

function PersonCompareCard({ person }: { person: PersonCard }) {
  const expertise = person.expertiseLevel as ExpertiseLevel;
  const plan = SUBSCRIPTION_PLANS_COPY[person.plan];

  return (
    <Link href={`/users/${person.userId}`} className="bg-card hover:border-primary/25 flex flex-col rounded-2xl border p-5">
      <div className="flex items-start gap-3">
        <GoboAvatar
          initials={initialsFromName(person.fullName)}
          photoUrl={person.photoUrl}
          avatarStyle={person.avatarStyle}
          avatarConfig={person.avatarConfig}
          expertiseLevel={person.expertiseLevel}
          sponsored={person.sponsored}
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate font-semibold">{person.fullName}</p>
            {person.kycVerified ? <VerificationBadge state="verified" /> : null}
            {person.sponsored ? (
              <span className="bg-accent text-primary rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase">
                {plan.name}
              </span>
            ) : null}
          </div>
          <p className="text-muted-foreground mt-0.5 text-sm">
            {person.headline ?? EXPERTISE_COPY[expertise]?.label}
            {person.city ? ` · ${person.city}` : ''}
          </p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
        <div>
          <dt className="text-muted-foreground">Rating</dt>
          <dd className="font-semibold">{person.averageRating.toFixed(1)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Reviews</dt>
          <dd className="font-semibold">{person.reviewCount}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Gobos done</dt>
          <dd className="font-semibold">{person.completedGigsCount}</dd>
        </div>
      </dl>
      {person.educationNote ? (
        <p className="text-muted-foreground mt-3 text-xs">Papers: {person.educationNote}</p>
      ) : null}
      {person.skills.length > 0 ? (
        <p className="mt-3 flex flex-wrap gap-1">
          {person.skills.slice(0, 4).map((skill) => (
            <span key={skill} className="bg-muted rounded-full px-2 py-0.5 text-[11px]">
              {skill}
            </span>
          ))}
        </p>
      ) : null}
    </Link>
  );
}

function PeopleBrowsePage() {
  const searchParams = useSearchParams();
  const [people, setPeople] = useState<PaginatedResult<PersonCard> | null>(null);
  const [q, setQ] = useState(searchParams.get('q') ?? '');
  const [city, setCity] = useState(searchParams.get('city') ?? '');
  const [expertise, setExpertise] = useState<ExpertiseLevel | ''>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (city) params.set('city', city);
    if (expertise) params.set('expertise', expertise);
    const response = await apiGet<PaginatedResult<PersonCard>>(`/api/people?${params.toString()}`);
    if (!response.success) {
      setError(response.error.message);
      setLoading(false);
      return;
    }
    setPeople(response.data);
    setLoading(false);
  }, [q, city, expertise]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  return (
    <div className="bg-[#f7f7f5] flex flex-1 flex-col">
      <div className="border-b bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Find talent</h1>
              <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
                Compare people by skill, city, ratings, and whether they are luso or ukatswiri.
              </p>
            </div>
            <Link href="/gigs" className={buttonVariants({ variant: 'outline' })}>
              Find a Gobo
            </Link>
          </div>

          <form
            className="grid gap-3 sm:grid-cols-[1fr_8rem_auto]"
            onSubmit={(event) => {
              event.preventDefault();
              void load();
            }}
          >
            <Input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Skill or name…" />
            <Input value={city} onChange={(event) => setCity(event.target.value)} placeholder="City" />
            <button type="submit" className={buttonVariants()}>
              Search
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setExpertise('')}
              className={cn(
                'min-h-11 rounded-full border px-3 text-sm',
                !expertise ? 'bg-foreground text-background border-foreground' : 'bg-white hover:bg-muted',
              )}
            >
              All levels
            </button>
            {EXPERTISE_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setExpertise(level)}
                className={cn(
                  'min-h-11 rounded-full border px-3 text-sm',
                  expertise === level ? 'bg-foreground text-background border-foreground' : 'bg-white hover:bg-muted',
                )}
              >
                {EXPERTISE_COPY[level].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {loading ? <LoadingState /> : null}
        {error ? <ErrorState description={error} onRetry={load} /> : null}
        {!loading && people && people.items.length === 0 ? (
          <EmptyState
            title="No people yet"
            description="Finish Gobo onboarding so your avatar CV can be compared here."
          />
        ) : null}
        {people && people.items.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {people.items.map((person) => (
              <PersonCompareCard key={person.userId} person={person} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function PeoplePage() {
  return (
    <Suspense fallback={<LoadingState page maxWidth="6xl" />}>
      <PeopleBrowsePage />
    </Suspense>
  );
}
