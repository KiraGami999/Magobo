'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/magobo/brand-logo';
import { HeaderSearch } from '@/components/magobo/header-search';
import { NotificationBell } from '@/components/magobo/notification-bell';
import { MARKETING_CATEGORIES } from '@/lib/marketing-categories';
import { useCurrentUser } from '@/lib/use-current-user';
import { apiPost } from '@/lib/api-client';
import { cn } from '@/lib/utils';

const PUBLIC_LINKS = [
  { href: '/gigs', label: 'Find a Gobo' },
  { href: '/people', label: 'People' },
  { href: '/map', label: 'Map' },
  { href: '/pricing', label: 'Plans' },
] as const;

type AppLink = { href: string; label: string };

function buildAppLinks(user: NonNullable<ReturnType<typeof useCurrentUser>['user']>): AppLink[] {
  const links: AppLink[] = [
    { href: '/messages', label: 'Gobo Chat' },
    { href: '/projects', label: 'Projects' },
  ];
  if (user.roles.includes('SERVICE_PROVIDER')) {
    links.push({ href: '/my/proposals', label: 'Proposals' });
  }
  links.push({ href: '/profile', label: 'Profile' });
  if (user.roles.includes('ADMIN')) {
    links.push({ href: '/admin', label: 'Admin' });
  }
  return links;
}

function navLinkClass(active: boolean) {
  return cn(
    'inline-flex min-h-10 items-center rounded-md px-2.5 text-sm font-medium transition-colors',
    active ? 'text-foreground' : 'text-foreground/75 hover:text-foreground',
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, refetch } = useCurrentUser();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    setCategoriesOpen(false);
  }, [pathname]);

  async function handleLogout() {
    setMobileOpen(false);
    await apiPost('/api/auth/logout', {});
    await refetch();
    router.push('/');
    router.refresh();
  }

  const appLinks = user ? buildAppLinks(user) : [];

  return (
    <header className="border-border bg-background sticky top-0 z-40 border-b">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <BrandLogo />
          <button
            type="button"
            className="text-foreground/80 hover:text-foreground hidden min-h-10 items-center gap-2 text-sm font-medium lg:inline-flex"
            aria-expanded={categoriesOpen}
            aria-controls="category-menu"
            onClick={() => setCategoriesOpen((open) => !open)}
          >
            <Menu className="size-4" />
            Categories
          </button>
        </div>

        <HeaderSearch />

        <div className="ml-auto flex items-center gap-2">
          {loading ? (
            <div className="h-11 w-28" />
          ) : (
            <>
            <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
              {PUBLIC_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={navLinkClass(pathname === link.href || pathname.startsWith(`${link.href}/`))}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {user ? (
              <>
                <nav className="hidden items-center gap-1 md:flex" aria-label="Account">
                  {appLinks.map((link) => (
                    <Link key={link.href} href={link.href} className={navLinkClass(pathname.startsWith(link.href))}>
                      {link.label}
                    </Link>
                  ))}
                  <NotificationBell />
                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    Log out
                  </Button>
                </nav>
                <div className="flex items-center gap-1 md:hidden">
                  <NotificationBell />
                </div>
                <Link
                  href="/gigs/new"
                  className="bg-foreground text-background hidden min-h-10 items-center rounded-md px-4 text-sm font-semibold sm:inline-flex"
                >
                  Post a Gobo
                </Link>
              </>
            ) : (
              <>
                <Link href="/onboarding" className="hidden min-h-10 items-center px-2 text-sm font-medium lg:inline-flex">
                  Become a Gobo
                </Link>
                <Link href="/login" className="hidden min-h-10 items-center px-2 text-sm font-medium sm:inline-flex">
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="bg-foreground text-background hidden min-h-10 items-center rounded-md px-4 text-sm font-semibold sm:inline-flex"
                >
                  Join
                </Link>
              </>
            )}

            </>
          )}

            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
      </div>

      <div className="border-border hidden border-t lg:block">
        <nav
          className="mx-auto flex w-full max-w-6xl items-center gap-5 overflow-x-auto px-4 py-2.5 text-sm sm:px-6 lg:px-8"
          aria-label="Categories"
        >
          <Link href="/gigs" className="font-semibold whitespace-nowrap">
            All categories
          </Link>
          {MARKETING_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/gigs?q=${encodeURIComponent(category.name)}`}
              className="text-foreground/75 hover:text-foreground whitespace-nowrap"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>

      {categoriesOpen ? (
        <div id="category-menu" className="border-border hidden border-t bg-white lg:block">
          <div className="mx-auto grid w-full max-w-6xl gap-2 px-4 py-4 sm:grid-cols-3 sm:px-6 lg:px-8">
            {MARKETING_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/gigs?q=${encodeURIComponent(category.name)}`}
                className="hover:bg-muted rounded-xl px-3 py-3"
              >
                <p className="text-sm font-semibold">{category.name}</p>
                <p className="text-muted-foreground mt-1 text-xs">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          className="border-border mx-auto flex w-full max-w-6xl flex-col gap-1 border-t px-4 py-3 sm:px-6 lg:hidden"
          aria-label="Mobile"
        >
          {PUBLIC_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass(false)} onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
          {MARKETING_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/gigs?q=${encodeURIComponent(category.name)}`}
              className={navLinkClass(false)}
              onClick={() => setMobileOpen(false)}
            >
              {category.name}
            </Link>
          ))}
          {user
            ? appLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={navLinkClass(pathname.startsWith(link.href))}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))
            : (
                <>
                  <Link href="/login" className={navLinkClass(false)} onClick={() => setMobileOpen(false)}>
                    Sign in
                  </Link>
                  <Link href="/register" className={navLinkClass(false)} onClick={() => setMobileOpen(false)}>
                    Join
                  </Link>
                </>
              )}
          <Link
            href={user ? '/gigs/new' : '/register'}
            className="bg-foreground text-background mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-md text-sm font-semibold"
            onClick={() => setMobileOpen(false)}
          >
            {user ? 'Post a Gobo' : 'Join Magobo'}
          </Link>
          {user ? (
            <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
              Log out
            </Button>
          ) : null}
        </nav>
      ) : null}
    </header>
  );
}
