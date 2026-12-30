'use client';

import { useCallback, useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import type { PaginatedResult, PublicCategory, PublicGig } from '@magobo/shared';
import { GigCard } from '@/components/magobo/gig-card';
import { LoadingState } from '@/components/magobo/loading-state';
import { ErrorState } from '@/components/magobo/error-state';
import { EmptyState } from '@/components/magobo/empty-state';
import { apiGet } from '@/lib/api-client';
import { useCurrentUser } from '@/lib/use-current-user';
import { cn } from '@/lib/utils';

function GigsBrowsePage() {
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useCurrentUser();
  const [gigs, setGigs] = useState<PaginatedResult<PublicGig> | null>(null);
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [q, setQ] = useState(searchParams.get('q') ?? '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') ?? '');
  const [city, setCity] = useState(searchParams.get('city') ?? '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (categoryId) params.set('categoryId', categoryId);
    if (city) params.set('city', city);

    const [gigsRes, categoriesRes] = await Promise.all([
      apiGet<PaginatedResult<PublicGig>>(`/api/gigs?${params.toString()}`),
      apiGet<{ categories: PublicCategory[] }>('/api/categories'),
    ]);

    if (!gigsRes.success) {
      setError(gigsRes.error.message);
      setLoading(false);
      return;
    }

    setGigs(gigsRes.data);
    if (categoriesRes.success) setCategories(categoriesRes.data.categories);
    setLoading(false);
  }, [q, categoryId, city]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const parentCategories = categories.filter((c) => !c.parentId);

  return (
    <div className="bg-[#f7f7f5] flex flex-1 flex-col">
      <div className="border-b bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Find a Gobo</h1>
              <p className="text-muted-foreground mt-1 text-sm">
                {gigs ? `${gigs.totalItems} results` : 'Search jobs, skills, or cities'}
              </p>
            </div>
            {authLoading ? null : user ? (
              <Link
                href="/gigs/new"
                className="bg-foreground text-background inline-flex min-h-10 items-center rounded-md px-4 text-sm font-semibold"
              >
                Post a Gobo
              </Link>
            ) : (
              <Link href="/register" className="text-sm font-semibold underline-offset-4 hover:underline">
                Join to post a Gobo
              </Link>
            )}
          </div>

          <form
            className="relative"
            onSubmit={(event) => {
              event.preventDefault();
              void load();
            }}
          >
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2" />
            <input
              className="h-12 w-full rounded-full border bg-white pr-4 pl-11 text-sm outline-none"
              placeholder="What Gobo do you need done?"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </form>

          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setCategoryId('')}
              className={cn(
                'min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium',
                !categoryId ? 'bg-foreground text-background border-foreground' : 'bg-white hover:bg-muted',
              )}
            >
              All
            </button>
            {parentCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryId(cat.id)}
                className={cn(
                  'min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium',
                  categoryId === cat.id ? 'bg-foreground text-background border-foreground' : 'bg-white hover:bg-muted',
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr] lg:px-8">
        <aside className="h-fit rounded-2xl border bg-white p-4">
          <label htmlFor="city-filter" className="mb-2 block text-sm font-semibold">
            City
          </label>
          <input
            id="city-filter"
            className="h-11 w-full rounded-lg border px-3 text-sm"
            placeholder="Lilongwe, Blantyre…"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <Link href="/people" className="hover:underline">
              Compare people
            </Link>
            <Link href="/map" className="hover:underline">
              Gobo Map
            </Link>
          </div>
        </aside>

        <div>
          {loading && <LoadingState />}
          {error && <ErrorState description={error} onRetry={load} />}
          {!loading && !error && gigs?.items.length === 0 && (
            <EmptyState title="No Gobos found" description="Try a different search or category." />
          )}
          {!loading && !error && gigs && gigs.items.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {gigs.items.map((gig) => (
                <GigCard key={gig.id} gig={gig} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function GigsPage() {
  return (
    <Suspense fallback={<LoadingState page maxWidth="6xl" />}>
      <GigsBrowsePage />
    </Suspense>
  );
}
