import { BrandLogo } from '@/components/magobo/brand-logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-[#07140f] px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        <BrandLogo className="text-white [&_span:last-child]:text-white" />
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] uppercase text-white/60">Join Magobo</p>
          <h1 className="mt-4 max-w-md text-4xl font-semibold tracking-tight">Success starts with the right Gobo</h1>
          <ul className="mt-6 space-y-3 text-sm text-white/80">
            <li>Find local jobs and people across Malawi</li>
            <li>Compare avatar CVs, ratings, luso and ukatswiri</li>
            <li>Keep chat, proposals, and work on-platform</li>
          </ul>
        </div>
        <p className="text-sm text-white/50">Blantyre · Lilongwe · Mzuzu · Zomba</p>
      </aside>
      <main className="flex flex-col bg-white">
        <header className="border-b px-4 py-4 lg:hidden">
          <BrandLogo />
        </header>
        <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
    </div>
  );
}
