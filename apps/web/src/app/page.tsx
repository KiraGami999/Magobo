import Link from 'next/link';
import { MagoboMap } from '@/components/magobo/magobo-map';
import { GoboAvatar, initialsFromName } from '@/components/magobo/gobo-avatar';
import { HomeHeroSearch } from '@/components/magobo/home-hero-search';
import { GigCard } from '@/components/magobo/gig-card';
import { MARKETING_CATEGORIES } from '@/lib/marketing-categories';
import { discoverGigs } from '@/server/services/gig.service';
import { discoverPeople } from '@/server/services/people.service';

const PACKS = [
  {
    title: 'Get local help',
    href: '/people',
    chips: ['Home Services', 'Transport & Delivery', 'Plumbing'],
  },
  {
    title: 'Learn and teach',
    href: '/people?q=Tutoring',
    chips: ['Education', 'Tutoring'],
  },
  {
    title: 'Grow your work',
    href: '/people?q=Web',
    chips: ['Technology', 'Professional Services', 'Creative & Design'],
  },
] as const;

const TRUST = ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba', 'KYC verified', 'On-platform chat'] as const;

export default async function Home() {
  let recommended: Awaited<ReturnType<typeof discoverGigs>> | null = null;
  let people: Awaited<ReturnType<typeof discoverPeople>> | null = null;
  try {
    recommended = await discoverGigs({ page: 1, pageSize: 6 });
  } catch {
    recommended = null;
  }
  try {
    people = await discoverPeople({ page: 1, pageSize: 8 });
  } catch {
    people = null;
  }

  return (
    <div className="bg-background flex flex-1 flex-col">
      <section className="relative overflow-hidden bg-[#07140f] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(46,125,90,0.38),transparent_42%),radial-gradient(circle_at_82%_8%,rgba(196,163,90,0.2),transparent_36%),linear-gradient(180deg,rgba(7,20,15,0.15),#07140f)]" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-14 pb-10 text-center sm:px-6 sm:pt-20 sm:pb-12 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Hire people ready to get the Gobo done
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base">
            Search local work in Malawi. Compare avatar CVs, ratings, and luso next to ukatswiri — then keep the chat on
            Magobo.
          </p>
          <div className="mt-8 w-full">
            <HomeHeroSearch />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs tracking-wide text-white/55 uppercase">
            <span>Across Malawi</span>
            {TRUST.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07140f] pb-12 text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 sm:px-6 lg:grid-cols-[1.45fr_1fr_1fr] lg:px-8">
          {PACKS.map((pack, index) => (
            <div
              key={pack.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur-sm"
            >
              <h2 className="text-xl font-semibold">{pack.title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {pack.chips.map((chip) => (
                  <Link
                    key={chip}
                    href={`/gigs?q=${encodeURIComponent(chip)}`}
                    className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/90 hover:bg-white/10"
                  >
                    {chip}
                  </Link>
                ))}
              </div>
              {index === 0 && people && people.items.length > 0 ? (
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {people.items.slice(0, 3).map((person) => (
                    <Link key={person.userId} href={`/users/${person.userId}`} className="min-w-0">
                      <div className="overflow-hidden rounded-2xl bg-black/30">
                        <div className="flex aspect-[3/4] items-end justify-center bg-[#123226] p-2">
                          <GoboAvatar
                            initials={initialsFromName(person.fullName)}
                            photoUrl={person.photoUrl}
                            avatarStyle={person.avatarStyle}
                            avatarConfig={person.avatarConfig}
                            expertiseLevel={person.expertiseLevel}
                            size="lg"
                            sponsored={person.sponsored}
                          />
                        </div>
                        <div className="p-2">
                          <p className="truncate text-xs font-medium">{person.fullName}</p>
                          <p className="text-[11px] text-white/60">★ {person.averageRating.toFixed(1)}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <Link href={pack.href} className="mt-6 inline-flex text-sm font-medium text-white hover:underline">
                  Show talent →
                </Link>
              )}
              {index === 0 ? (
                <Link href="/people" className="mt-4 inline-flex text-sm text-white/80 hover:underline">
                  Show more talent →
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Popular categories</h2>
          <p className="text-muted-foreground mt-2 text-sm">Start from a skill, then compare people and open Gobos.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETING_CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.slug}
                  href={`/gigs?q=${encodeURIComponent(category.name)}`}
                  className="hover:border-foreground/20 flex min-h-24 items-start gap-3 rounded-2xl border bg-white p-4 transition-shadow hover:shadow-sm"
                >
                  <span className="bg-muted flex size-11 shrink-0 items-center justify-center rounded-xl">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold">{category.name}</span>
                    <span className="text-muted-foreground mt-1 block text-sm">{category.description}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Open Gobos</h2>
            <p className="text-muted-foreground mt-2 max-w-xl text-sm">
              Live jobs from Malawi. Sponsored Gobos sit first, then the rest.
            </p>
          </div>
          <Link href="/gigs" className="text-sm font-semibold underline-offset-4 hover:underline">
            Explore all →
          </Link>
        </div>
        {recommended && recommended.items.length > 0 ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recommended.items.map((gig) => (
              <GigCard key={gig.id} gig={gig} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground mt-8 rounded-2xl border border-dashed px-6 py-12 text-center text-sm">
            No open Gobos yet.{' '}
            <Link href="/gigs/new" className="text-primary font-medium underline-offset-4 hover:underline">
              Post a Gobo
            </Link>
          </p>
        )}
      </section>

      <section className="bg-muted/40 py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl bg-[#07140f] p-8 text-white">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/60">Need work done</p>
            <h2 className="mt-3 text-2xl font-semibold">Post a Gobo in minutes</h2>
            <p className="mt-3 text-sm text-white/75">
              Say what you need, the city, and the budget in MWK. People send proposals on Magobo.
            </p>
            <Link
              href="/gigs/new"
              className="mt-6 inline-flex min-h-11 items-center rounded-md bg-white px-5 text-sm font-semibold text-[#07140f]"
            >
              Post a Gobo
            </Link>
          </div>
          <div className="rounded-3xl border bg-background p-8">
            <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">Offer your skill</p>
            <h2 className="mt-3 text-2xl font-semibold">Your avatar is your CV</h2>
            <p className="text-muted-foreground mt-3 text-sm">
              Build a character, put it on the map, and get found for Gobos in your city.
            </p>
            <Link
              href="/onboarding"
              className="bg-foreground text-background mt-6 inline-flex min-h-11 items-center rounded-md px-5 text-sm font-semibold"
            >
              Become a Gobo
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">People on the map</h2>
            <p className="text-muted-foreground mt-2 text-sm">City-level avatars — never live GPS.</p>
          </div>
          <Link href="/map" className="text-sm font-semibold underline-offset-4 hover:underline">
            Open Gobo Map →
          </Link>
        </div>
        <MagoboMap compact />
      </section>
    </div>
  );
}
