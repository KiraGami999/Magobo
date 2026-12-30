'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { createGigSchema, type PublicCategory } from '@magobo/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/magobo/form-field';
import { apiGet, apiPost } from '@/lib/api-client';
import { useCurrentUser } from '@/lib/use-current-user';
import { cn } from '@/lib/utils';

const STEPS = ['Category', 'Describe', 'Budget & city'] as const;

export default function NewGigPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useCurrentUser();
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [budgetMax, setBudgetMax] = useState('');
  const [city, setCity] = useState('Lilongwe');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.replace('/login');
  }, [authLoading, user, router]);

  useEffect(() => {
    void apiGet<{ categories: PublicCategory[] }>('/api/categories').then((res) => {
      if (res.success) setCategories(res.data.categories.flatMap((c) => c.children ?? []));
    });
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const budgetMaxMinor = Math.round(parseFloat(budgetMax || '0') * 100);
    if (!budgetMaxMinor) {
      toast.error('Add a budget in MWK.');
      return;
    }

    const parsed = createGigSchema.safeParse({
      title,
      description,
      categoryId,
      budgetMaxMinor,
      location: city ? { city } : undefined,
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? 'Invalid input.');
      return;
    }

    setSubmitting(true);
    const response = await apiPost<{ gig: { id: string } }>('/api/gigs', parsed.data);
    setSubmitting(false);

    if (!response.success) {
      toast.error(response.error.message);
      return;
    }

    toast.success('Draft created.');
    router.push(`/gigs/${response.data.gig.id}/edit`);
  }

  function next() {
    if (step === 0 && !categoryId) {
      toast.error('Pick a category.');
      return;
    }
    if (step === 1 && (title.trim().length < 5 || description.trim().length < 20)) {
      toast.error('Title needs at least 5 characters and the description at least 20.');
      return;
    }
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  }

  return (
    <div className="bg-[#f7f7f5] flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">Create a Gobo</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Post work in three steps</h1>
          </div>
          <Link href="/gigs" className="text-sm font-medium underline-offset-4 hover:underline">
            Cancel
          </Link>
        </div>

        <ol className="mb-6 grid grid-cols-3 gap-2">
          {STEPS.map((label, index) => (
            <li
              key={label}
              className={cn(
                'rounded-full px-3 py-2 text-center text-xs font-semibold',
                index === step ? 'bg-foreground text-background' : 'bg-white text-muted-foreground border',
              )}
            >
              {index + 1}. {label}
            </li>
          ))}
        </ol>

        <form className="rounded-3xl border bg-white p-5 sm:p-8" onSubmit={handleSubmit}>
          {step === 0 ? (
            <div>
              <h2 className="text-lg font-semibold">What kind of Gobo is this?</h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryId(cat.id)}
                    className={cn(
                      'min-h-12 rounded-xl border px-4 text-left text-sm font-medium',
                      categoryId === cat.id ? 'border-foreground bg-muted' : 'hover:bg-muted/60',
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Describe the work</h2>
              <FormField id="title" label="Title">
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Need MSCE maths tutor for Form 3"
                />
              </FormField>
              <FormField id="description" label="Description">
                <textarea
                  id="description"
                  className="border-input bg-background min-h-32 w-full rounded-lg border px-3 py-2 text-sm"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What needs doing, when, and any details that help the right person reply."
                />
              </FormField>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Budget and city</h2>
              <FormField id="budget" label="Budget (MWK)">
                <Input id="budget" type="number" min="0" value={budgetMax} onChange={(e) => setBudgetMax(e.target.value)} />
              </FormField>
              <FormField id="city" label="City">
                <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} />
              </FormField>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <Button type="button" variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={next}>
                Continue
              </Button>
            ) : (
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Saving draft…' : 'Save as draft'}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
