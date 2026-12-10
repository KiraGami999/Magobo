import type { Metadata } from 'next';
import Link from 'next/link';
import { MagoboMap } from '@/components/magobo/magobo-map';
import { buttonVariants } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Local map',
  description:
    'See Magobo people and open gigs on a map of Malawi. Avatars are city-level and opt-in — never live GPS.',
};

export default function MapPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">Nearby</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">See who is working around you</h1>
          <p className="text-muted-foreground mt-3 text-sm sm:text-base">
            Magobo is a local gig marketplace with a Snap-style map. People who opt in appear as avatars in their
            city. Open gigs show up as pins you can hire from — all hiring stays on-platform.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/gigs" className={buttonVariants({ variant: 'outline' })}>
            Browse gigs
          </Link>
          <Link href="/profile" className={buttonVariants()}>
            Appear on the map
          </Link>
        </div>
      </div>
      <MagoboMap />
    </div>
  );
}
