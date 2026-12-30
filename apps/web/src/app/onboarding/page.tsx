'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  DEFAULT_AVATAR_CONFIG,
  EXPERTISE_COPY,
  EXPERTISE_LEVELS,
  goboOnboardingSchema,
  parseAvatarConfig,
  type AvatarCharacterConfig,
  type ExpertiseLevel,
  type OwnProfile,
} from '@magobo/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AvatarCustomizer } from '@/components/magobo/avatar-customizer';
import { FormField } from '@/components/magobo/form-field';
import { apiGet, apiPost } from '@/lib/api-client';
import { useCurrentUser } from '@/lib/use-current-user';
import { cn } from '@/lib/utils';

export default function GoboOnboardingPage() {
  const router = useRouter();
  const { user, loading } = useCurrentUser();
  const [headline, setHeadline] = useState('');
  const [city, setCity] = useState('Lilongwe');
  const [skills, setSkills] = useState('');
  const [expertiseLevel, setExpertiseLevel] = useState<ExpertiseLevel>('LUSO');
  const [educationNote, setEducationNote] = useState('');
  const [avatarConfig, setAvatarConfig] = useState<AvatarCharacterConfig>(DEFAULT_AVATAR_CONFIG);
  const [mapVisible, setMapVisible] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.replace('/login');
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;
    void apiGet<{ profile: OwnProfile }>('/api/profile/me').then((response) => {
      if (!response.success || !response.data.profile.userProfile) return;
      const profile = response.data.profile.userProfile;
      setAvatarConfig(parseAvatarConfig(profile.avatarConfig));
      if (profile.headline) setHeadline(profile.headline);
      if (profile.location.city) setCity(profile.location.city);
      if (profile.skills.length > 0) setSkills(profile.skills.join(', '));
      if (EXPERTISE_LEVELS.includes(profile.expertiseLevel as ExpertiseLevel)) {
        setExpertiseLevel(profile.expertiseLevel as ExpertiseLevel);
      }
      if (profile.educationNote) setEducationNote(profile.educationNote);
      setMapVisible(profile.mapVisible);
    });
  }, [user]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = goboOnboardingSchema.safeParse({
      headline,
      city,
      skills: skills
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean),
      expertiseLevel,
      educationNote: educationNote || undefined,
      avatarStyle: 'NYANJA',
      avatarConfig,
      mapVisible,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? 'Check the form.');
      return;
    }
    setSaving(true);
    const response = await apiPost('/api/onboarding', parsed.data);
    setSaving(false);
    if (!response.success) {
      toast.error(response.error.message);
      return;
    }
    toast.success('Your character is now your CV on Magobo.');
    router.push('/map');
    router.refresh();
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div>
        <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">Gobo onboarding</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Build your Gobo character</h1>
        <p className="text-muted-foreground mt-2 text-sm sm:text-base">
          Mix eyes, hair, skin, and clothes until the character feels like you. This face is your CV on the map.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="rounded-2xl border p-4">
          <AvatarCustomizer value={avatarConfig} onChange={setAvatarConfig} />
        </div>

        <FormField id="headline" label="CV line">
          <Input
            id="headline"
            value={headline}
            onChange={(event) => setHeadline(event.target.value)}
            placeholder="MSCE maths tutor · Area 25"
          />
        </FormField>
        <FormField id="city" label="City">
          <Input id="city" value={city} onChange={(event) => setCity(event.target.value)} />
        </FormField>
        <FormField id="skills" label="Skills (comma-separated)">
          <Input
            id="skills"
            value={skills}
            onChange={(event) => setSkills(event.target.value)}
            placeholder="Tutoring, plumbing, welding…"
          />
        </FormField>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Where you sit in the work</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {EXPERTISE_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setExpertiseLevel(level)}
                className={cn(
                  'min-h-11 rounded-xl border px-3 py-2 text-left text-sm',
                  expertiseLevel === level ? 'border-primary bg-accent' : 'hover:bg-muted',
                )}
              >
                <span className="font-medium">
                  {EXPERTISE_COPY[level].label} · {EXPERTISE_COPY[level].chichewa}
                </span>
                <span className="text-muted-foreground mt-1 block text-xs">{EXPERTISE_COPY[level].description}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <FormField id="educationNote" label="Papers or trade (optional)">
          <Input
            id="educationNote"
            value={educationNote}
            onChange={(event) => setEducationNote(event.target.value)}
            placeholder="PhD Education, City & Guilds, MSCE…"
          />
        </FormField>
        <label className="flex min-h-11 items-start gap-3 rounded-xl border p-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 size-4"
            checked={mapVisible}
            onChange={(event) => setMapVisible(event.target.checked)}
          />
          Show my character on the Gobo Map (city-level, not live GPS).
        </label>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Put me on Magobo'}
        </Button>
      </form>
    </div>
  );
}
