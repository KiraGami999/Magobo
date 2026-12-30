'use client';

import { useState, type FormEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export function HeaderSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const [q, setQ] = useState('');

  if (pathname === '/') return null;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next = q.trim();
    router.push(next ? `/gigs?q=${encodeURIComponent(next)}` : '/gigs');
  }

  return (
    <form onSubmit={onSubmit} className="relative hidden min-w-0 flex-1 lg:block">
      <label htmlFor="header-search" className="sr-only">
        Search Gobos
      </label>
      <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <input
        id="header-search"
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder="What Gobo do you need?"
        className="bg-muted/60 h-10 w-full max-w-md rounded-full border pr-4 pl-9 text-sm outline-none"
      />
    </form>
  );
}
