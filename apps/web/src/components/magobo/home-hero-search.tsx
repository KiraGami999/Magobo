'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Search, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const QUICK_SEARCHES = [
  'MSCE maths tutor in Lilongwe',
  'Fix leaking kitchen pipes',
  'Wedding catering for 80 guests',
  'Build a small shop website',
] as const;

const TRENDING_SEARCHES = ['Tutoring', 'Plumbing', 'Catering', 'Web Development', 'Electrical', 'Driving'] as const;

export function HomeHeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<'quick' | 'trending'>('quick');

  function go(query: string) {
    const next = query.trim();
    router.push(next ? `/gigs?q=${encodeURIComponent(next)}` : '/gigs');
  }

  return (
    <div className="mx-auto w-full max-w-3xl rounded-[1.75rem] border border-white/15 bg-black/35 p-3 shadow-2xl backdrop-blur-md sm:p-4">
      <form
        className="relative"
        onSubmit={(event) => {
          event.preventDefault();
          go(q);
        }}
      >
        <label htmlFor="home-search" className="sr-only">
          Search Gobos or skills
        </label>
        <input
          id="home-search"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Try “maths tutor in Lilongwe”"
          className="h-14 w-full rounded-full bg-white px-5 pr-14 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 sm:text-base"
        />
        <button
          type="submit"
          className="bg-foreground text-background absolute top-1/2 right-1.5 flex size-11 -translate-y-1/2 items-center justify-center rounded-full"
          aria-label="Search"
        >
          <Search className="size-4" />
        </button>
      </form>

      <div className="mt-4 flex items-center justify-center gap-6 border-b border-white/10 pb-2 text-sm">
        <button
          type="button"
          onClick={() => setTab('quick')}
          className={cn(
            'inline-flex min-h-10 items-center gap-1.5 border-b-2 px-1 font-medium',
            tab === 'quick' ? 'border-white text-white' : 'border-transparent text-white/70',
          )}
        >
          <Search className="size-3.5" />
          Quick search
        </button>
        <button
          type="button"
          onClick={() => setTab('trending')}
          className={cn(
            'inline-flex min-h-10 items-center gap-1.5 border-b-2 px-1 font-medium',
            tab === 'trending' ? 'border-white text-white' : 'border-transparent text-white/70',
          )}
        >
          <TrendingUp className="size-3.5" />
          Trending searches
        </button>
      </div>

      <ul className="mt-1">
        {(tab === 'quick' ? QUICK_SEARCHES : TRENDING_SEARCHES).map((item) => (
          <li key={item}>
            <button
              type="button"
              onClick={() => go(item)}
              className="flex min-h-11 w-full items-center justify-between gap-3 border-b border-white/10 px-2 text-left text-sm text-white/90 last:border-0 hover:bg-white/5"
            >
              <span>{item}</span>
              <ArrowUpRight className="size-4 shrink-0 text-white/60" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
