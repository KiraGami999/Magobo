import type { Metadata } from 'next';
import Link from 'next/link';
import { MagoboMap } from '@/components/magobo/magobo-map';
import { buttonVariants } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Gobo Map',
  description:
    'See Magobo avatars and open Gobos on a map of Malawi. City-level, opt-in — never live GPS.',
};

export default function MapPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">Gobo Map</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Avatars that are CVs</h1>
          <p className="text-muted-foreground mt-3 text-sm sm:text-base">
            Each face on the map is a person&apos;s Gobo CV — luso or ukatswiri, ratings attached. Open Gobos sit
            beside them. City-level only, never live GPS.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/gigs" className={buttonVariants({ variant: 'outline' })}>
            Find a Gobo
          </Link>
          <Link href="/onboarding" className={buttonVariants()}>
            Build your avatar
          </Link>
        </div>
      </div>
      <MagoboMap />
    </div>
  );
}
