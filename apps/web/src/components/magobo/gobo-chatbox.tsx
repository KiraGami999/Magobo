'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageCircle, X } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ACTIONS = [
  { href: '/gigs', label: 'Find a Gobo', body: 'Open work near you, in MWK.' },
  { href: '/people', label: 'Compare people', body: 'Ratings, luso vs ukatswiri, same skill.' },
  { href: '/messages', label: 'Gobo Chat', body: 'Keep the talk on Magobo.' },
  { href: '/onboarding', label: 'Build your avatar CV', body: 'Your face on the map is your CV.' },
] as const;

export function GoboChatbox() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
      {open ? (
        <div className="bg-background w-[min(100vw-2rem,22rem)] rounded-2xl border p-4 shadow-xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Gobo Chatbox</p>
              <p className="text-muted-foreground mt-1 text-xs">
                Muli bwanji. Magobo keeps hiring and chat on-platform — no WhatsApp chasing.
              </p>
            </div>
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground min-h-11 min-w-11"
              aria-label="Close Gobo Chatbox"
              onClick={() => setOpen(false)}
            >
              <X className="size-4" />
            </button>
          </div>
          <ul className="mt-3 space-y-2">
            {ACTIONS.map((action) => (
              <li key={action.href}>
                <Link
                  href={action.href}
                  className="hover:bg-muted block rounded-xl border px-3 py-2"
                  onClick={() => setOpen(false)}
                >
                  <p className="text-sm font-medium">{action.label}</p>
                  <p className="text-muted-foreground text-xs">{action.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          buttonVariants({ size: 'lg' }),
          'h-14 rounded-full px-5 shadow-lg',
        )}
        aria-expanded={open}
        aria-label={open ? 'Close Gobo Chatbox' : 'Open Gobo Chatbox'}
      >
        <MessageCircle className="size-5" />
        Gobo Chat
      </button>
    </div>
  );
}
