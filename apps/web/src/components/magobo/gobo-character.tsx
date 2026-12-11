import {
  AVATAR_HAIR_HEX,
  AVATAR_OUTFIT_HEX,
  AVATAR_SKIN_HEX,
  DEFAULT_AVATAR_CONFIG,
  parseAvatarConfig,
  type AvatarCharacterConfig,
} from '@magobo/shared';
import { cn } from '@/lib/utils';

function Hair({ config }: { config: AvatarCharacterConfig }) {
  const fill = AVATAR_HAIR_HEX[config.hairColor];
  switch (config.hair) {
    case 'AFRO':
      return <ellipse cx="50" cy="34" rx="28" ry="24" fill={fill} />;
    case 'BRAIDS':
      return (
        <>
          <ellipse cx="50" cy="30" rx="22" ry="16" fill={fill} />
          {[28, 38, 50, 62, 72].map((x) => (
            <rect key={x} x={x - 2} y="38" width="4" height="26" rx="2" fill={fill} />
          ))}
        </>
      );
    case 'CORNROWS':
      return (
        <>
          <ellipse cx="50" cy="30" rx="20" ry="14" fill={fill} />
          {[34, 42, 50, 58, 66].map((x) => (
            <path key={x} d={`M${x} 28 Q${x + 2} 48 ${x} 58`} stroke={fill} strokeWidth="3" fill="none" />
          ))}
        </>
      );
    case 'LOCS':
      return (
        <>
          <ellipse cx="50" cy="30" rx="20" ry="14" fill={fill} />
          {[30, 40, 50, 60, 70].map((x) => (
            <rect key={x} x={x - 3} y="36" width="6" height="30" rx="3" fill={fill} />
          ))}
        </>
      );
    case 'BUN':
      return (
        <>
          <ellipse cx="50" cy="32" rx="18" ry="12" fill={fill} />
          <circle cx="50" cy="18" r="10" fill={fill} />
        </>
      );
    case 'SHAVE':
      return <ellipse cx="50" cy="34" rx="18" ry="10" fill={fill} opacity="0.35" />;
    case 'WRAP':
      return (
        <>
          <path d="M22 40 Q50 10 78 40 L74 48 Q50 24 26 48 Z" fill="#0f6b4c" />
          <path d="M26 44 Q50 22 74 44" stroke="#f4c430" strokeWidth="3" fill="none" />
        </>
      );
    default:
      return <ellipse cx="50" cy="32" rx="20" ry="12" fill={fill} />;
  }
}

function Face({ config }: { config: AvatarCharacterConfig }) {
  const mouth =
    config.face === 'SMILE'
      ? 'M40 62 Q50 70 60 62'
      : config.face === 'FRIENDLY'
        ? 'M42 63 Q50 68 58 63'
        : config.face === 'FOCUS'
          ? 'M42 64 H58'
          : 'M44 64 Q50 66 56 64';
  return (
    <>
      <ellipse cx="40" cy="52" rx="3" ry="3.5" fill="#1a1210" />
      <ellipse cx="60" cy="52" rx="3" ry="3.5" fill="#1a1210" />
      <path d={mouth} stroke="#1a1210" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  );
}

function Accessory({ config }: { config: AvatarCharacterConfig }) {
  switch (config.accessory) {
    case 'GLASSES':
      return (
        <>
          <circle cx="40" cy="52" r="7" fill="none" stroke="#1a1210" strokeWidth="2" />
          <circle cx="60" cy="52" r="7" fill="none" stroke="#1a1210" strokeWidth="2" />
          <path d="M47 52 H53" stroke="#1a1210" strokeWidth="2" />
        </>
      );
    case 'CAP':
      return (
        <>
          <ellipse cx="50" cy="28" rx="22" ry="10" fill="#1f4d3a" />
          <rect x="28" y="28" width="44" height="8" fill="#1f4d3a" />
        </>
      );
    case 'HEADPHONES':
      return (
        <>
          <path d="M28 48 Q28 28 50 26 Q72 28 72 48" stroke="#222" strokeWidth="4" fill="none" />
          <rect x="22" y="46" width="10" height="16" rx="4" fill="#222" />
          <rect x="68" y="46" width="10" height="16" rx="4" fill="#222" />
        </>
      );
    case 'BEADS':
      return (
        <>
          {[36, 44, 52, 60, 68].map((x) => (
            <circle key={x} cx={x} cy="78" r="3" fill="#f4c430" />
          ))}
        </>
      );
    default:
      return null;
  }
}

export function GoboCharacter({
  config,
  className,
  title,
}: {
  config?: Partial<AvatarCharacterConfig> | null | unknown;
  className?: string;
  title?: string;
}) {
  const character = parseAvatarConfig(config ?? DEFAULT_AVATAR_CONFIG);
  const skin = AVATAR_SKIN_HEX[character.skin];
  const outfit = AVATAR_OUTFIT_HEX[character.outfit];

  return (
    <svg
      viewBox="0 0 100 120"
      className={cn('size-full', className)}
      role="img"
      aria-label={title ?? 'Gobo avatar'}
    >
      <circle cx="50" cy="60" r="48" fill="#e8f2ec" />
      <path d="M22 118 Q50 92 78 118" fill={outfit.primary} />
      <path d="M36 100 L50 88 L64 100" fill={outfit.secondary} />
      <circle cx="50" cy="52" r="26" fill={skin} />
      <Hair config={character} />
      <Face config={character} />
      <Accessory config={character} />
    </svg>
  );
}
