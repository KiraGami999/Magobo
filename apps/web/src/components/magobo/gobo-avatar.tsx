import {
  AVATAR_COPY,
  DEFAULT_AVATAR_CONFIG,
  EXPERTISE_COPY,
  parseAvatarConfig,
  type AvatarStyle,
  type ExpertiseLevel,
} from '@magobo/shared';
import { GoboCharacter } from '@/components/magobo/gobo-character';
import { cn } from '@/lib/utils';

export function initialsFromName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

function isAvatarStyle(value: string | null | undefined): value is AvatarStyle {
  return Boolean(value && value in AVATAR_COPY);
}

function isExpertise(value: string | null | undefined): value is ExpertiseLevel {
  return Boolean(value && value in EXPERTISE_COPY);
}

export function GoboAvatar({
  initials,
  photoUrl,
  avatarStyle,
  avatarConfig,
  expertiseLevel,
  size = 'md',
  sponsored = false,
}: {
  initials: string;
  photoUrl?: string | null;
  avatarStyle?: string | null;
  avatarConfig?: unknown;
  expertiseLevel?: string | null;
  size?: 'sm' | 'md' | 'lg';
  sponsored?: boolean;
}) {
  const style = isAvatarStyle(avatarStyle) ? avatarStyle : 'NYANJA';
  const expertise = isExpertise(expertiseLevel) ? expertiseLevel : null;
  const character = parseAvatarConfig(avatarConfig ?? DEFAULT_AVATAR_CONFIG);
  const box = size === 'lg' ? 'size-20' : size === 'sm' ? 'size-10' : 'size-14';

  return (
    <span className="relative inline-flex shrink-0">
      <span
        className={cn(
          'flex items-center justify-center overflow-hidden rounded-full font-semibold ring-2 ring-white',
          box,
          photoUrl ? AVATAR_COPY[style].className : 'bg-muted',
          sponsored && 'ring-primary',
        )}
      >
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoUrl} alt="" className="size-full object-cover" />
        ) : (
          <GoboCharacter config={character} className="size-full" title={initials} />
        )}
      </span>
      {expertise ? (
        <span className="bg-background absolute -right-1 -bottom-1 rounded-full border px-1 text-[9px] font-semibold tracking-wide uppercase">
          {EXPERTISE_COPY[expertise].chichewa.slice(0, 1)}
        </span>
      ) : null}
    </span>
  );
}
