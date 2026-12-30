import Link from 'next/link';
import { BrandLogo } from '@/components/magobo/brand-logo';
import { MARKETING_CATEGORIES } from '@/lib/marketing-categories';

const FOOTER_COLUMNS = [
  {
    title: 'Categories',
    links: MARKETING_CATEGORIES.map((category) => ({
      href: `/gigs?q=${encodeURIComponent(category.name)}`,
      label: category.name,
    })),
  },
  {
    title: 'Magobo',
    links: [
      { href: '/gigs', label: 'Find a Gobo' },
      { href: '/people', label: 'Find talent' },
      { href: '/map', label: 'Gobo Map' },
      { href: '/gigs/new', label: 'Post a Gobo' },
      { href: '/pricing', label: 'Plans' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/profile/kyc', label: 'KYC verification' },
      { href: '/onboarding', label: 'Become a Gobo' },
      { href: '/login', label: 'Sign in' },
      { href: '/register', label: 'Join' },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-border bg-muted/40 mt-auto border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="max-w-xs">
          <BrandLogo />
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
            Magobo — ma Gobo. Work for Malawi: your avatar is your CV, chat stays here, and neighbours can compare luso
            with ukatswiri.
          </p>
        </div>
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">{column.title}</p>
            <ul className="mt-4 space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-primary text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-border mx-auto flex w-full max-w-6xl flex-col gap-2 border-t px-4 py-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-muted-foreground">© {new Date().getFullYear()} Magobo. Built for trust.</p>
        <p className="text-muted-foreground">Blantyre · Lilongwe · Mzuzu · Zomba</p>
      </div>
    </footer>
  );
}
