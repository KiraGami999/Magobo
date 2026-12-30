import {
  AVATAR_HAIR_HEX,
  AVATAR_OUTFIT_COLOR_HEX,
  AVATAR_SKIN_HEX,
  DEFAULT_AVATAR_CONFIG,
  parseAvatarConfig,
  type AvatarCharacterConfig,
} from '@magobo/shared';
import { cn } from '@/lib/utils';

function Head({ config, skin }: { config: AvatarCharacterConfig; skin: string }) {
  switch (config.faceShape) {
    case 'OVAL':
      return <ellipse cx="50" cy="52" rx="23" ry="28" fill={skin} />;
    case 'SQUARE':
      return <rect x="26" y="28" width="48" height="50" rx="12" fill={skin} />;
    case 'HEART':
      return <path d="M28 46 Q28 28 50 30 Q72 28 72 46 Q74 68 50 80 Q26 68 28 46 Z" fill={skin} />;
    default:
      return <circle cx="50" cy="52" r="26" fill={skin} />;
  }
}

function Hair({ config }: { config: AvatarCharacterConfig }) {
  const fill = AVATAR_HAIR_HEX[config.hairColor];
  switch (config.hair) {
    case 'AFRO':
      return <ellipse cx="50" cy="30" rx="34" ry="30" fill={fill} />;
    case 'BRAIDS':
      return (
        <>
          <ellipse cx="50" cy="28" rx="23" ry="16" fill={fill} />
          {[26, 36, 50, 64, 74].map((x) => (
            <rect key={x} x={x - 2.5} y="36" width="5" height="36" rx="2.5" fill={fill} />
          ))}
        </>
      );
    case 'CORNROWS':
      return (
        <>
          <ellipse cx="50" cy="30" rx="21" ry="15" fill={fill} />
          {[34, 42, 50, 58, 66].map((x) => (
            <path key={x} d={`M${x} 22 Q${x + 3} 42 ${x} 58`} stroke={fill} strokeWidth="3.6" fill="none" />
          ))}
        </>
      );
    case 'LOCS':
      return (
        <>
          <ellipse cx="50" cy="28" rx="22" ry="15" fill={fill} />
          {[28, 39, 50, 61, 72].map((x) => (
            <rect key={x} x={x - 3.5} y="34" width="7" height="40" rx="3.5" fill={fill} />
          ))}
        </>
      );
    case 'BUN':
      return (
        <>
          <ellipse cx="50" cy="32" rx="20" ry="13" fill={fill} />
          <circle cx="50" cy="12" r="13" fill={fill} />
        </>
      );
    case 'SHAVE':
      return <ellipse cx="50" cy="36" rx="16" ry="8" fill={fill} opacity="0.28" />;
    case 'WRAP':
      return (
        <>
          <path d="M18 42 Q50 2 82 42 L76 54 Q50 18 24 54 Z" fill="#0f6b4c" />
          <path d="M24 46 Q50 16 76 46" stroke="#f4c430" strokeWidth="4" fill="none" />
          <circle cx="72" cy="28" r="6" fill="#c45c26" />
        </>
      );
    case 'FADE':
      return (
        <>
          <ellipse cx="50" cy="36" rx="18" ry="7" fill={fill} opacity="0.35" />
          <ellipse cx="50" cy="24" rx="16" ry="14" fill={fill} />
        </>
      );
    case 'PONYTAIL':
      return (
        <>
          <ellipse cx="50" cy="30" rx="21" ry="14" fill={fill} />
          <path d="M70 32 Q90 50 80 88" stroke={fill} strokeWidth="9" fill="none" strokeLinecap="round" />
        </>
      );
    case 'TWISTS':
      return (
        <>
          <ellipse cx="50" cy="28" rx="22" ry="15" fill={fill} />
          {[30, 42, 54, 66].map((x) => (
            <path
              key={x}
              d={`M${x} 34 q5 10 0 20 q-5 10 0 20`}
              stroke={fill}
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </>
      );
    case 'HIGH_TOP':
      return (
        <>
          <rect x="30" y="4" width="40" height="30" rx="8" fill={fill} />
          <ellipse cx="50" cy="34" rx="21" ry="8" fill={fill} />
        </>
      );
    default:
      return <path d="M28 40 Q28 18 50 16 Q72 18 72 40 Q62 28 50 28 Q38 28 28 40 Z" fill={fill} />;
  }
}

function Brows({ config }: { config: AvatarCharacterConfig }) {
  const stroke = config.brows === 'BOLD' ? 3 : 2;
  if (config.brows === 'ARCHED') {
    return (
      <>
        <path d="M33 45 Q40 40 47 45" stroke="#1a1210" strokeWidth={stroke} fill="none" strokeLinecap="round" />
        <path d="M53 45 Q60 40 67 45" stroke="#1a1210" strokeWidth={stroke} fill="none" strokeLinecap="round" />
      </>
    );
  }
  if (config.brows === 'STRAIGHT') {
    return (
      <>
        <path d="M33 45 H47" stroke="#1a1210" strokeWidth={stroke} strokeLinecap="round" />
        <path d="M53 45 H67" stroke="#1a1210" strokeWidth={stroke} strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <path d="M33 46 Q40 43 47 46" stroke="#1a1210" strokeWidth={stroke} fill="none" strokeLinecap="round" />
      <path d="M53 46 Q60 43 67 46" stroke="#1a1210" strokeWidth={stroke} fill="none" strokeLinecap="round" />
    </>
  );
}

function Eye({
  cx,
  kind,
  wink,
}: {
  cx: number;
  kind: AvatarCharacterConfig['eyes'];
  wink: boolean;
}) {
  if (wink) {
    return <path d={`M${cx - 5} 52 Q${cx} 55 ${cx + 5} 52`} stroke="#1a1210" strokeWidth="2.2" fill="none" strokeLinecap="round" />;
  }
  if (kind === 'SLEEPY') {
    return (
      <>
        <ellipse cx={cx} cy="53" rx="5.5" ry="2.4" fill="#fff" />
        <circle cx={cx} cy="53.4" r="1.8" fill="#1a1210" />
        <path d={`M${cx - 6} 51 H${cx + 6}`} stroke="#1a1210" strokeWidth="1.6" strokeLinecap="round" />
      </>
    );
  }
  if (kind === 'ALMOND') {
    return (
      <>
        <ellipse cx={cx} cy="52" rx="6.2" ry="2.8" fill="#fff" />
        <ellipse cx={cx} cy="52" rx="2.2" ry="2.4" fill="#1a1210" />
      </>
    );
  }
  if (kind === 'WIDE') {
    return (
      <>
        <circle cx={cx} cy="52" r="5.4" fill="#fff" />
        <circle cx={cx} cy="52" r="2.8" fill="#1a1210" />
        <circle cx={cx + 1} cy="50.8" r="0.8" fill="#fff" />
      </>
    );
  }
  if (kind === 'BRIGHT') {
    return (
      <>
        <ellipse cx={cx} cy="52" rx="4.6" ry="5.2" fill="#fff" />
        <circle cx={cx} cy="52.4" r="2.6" fill="#3b2417" />
        <circle cx={cx + 1.1} cy="51.2" r="0.9" fill="#fff" />
      </>
    );
  }
  return (
    <>
      <circle cx={cx} cy="52" r="3.6" fill="#fff" />
      <circle cx={cx} cy="52" r="2.2" fill="#1a1210" />
    </>
  );
}

function Face({ config }: { config: AvatarCharacterConfig }) {
  const winkLeft = config.face === 'WINK';
  const mouth =
    config.face === 'SMILE' || config.face === 'WINK'
      ? 'M40 64 Q50 72 60 64'
      : config.face === 'FRIENDLY'
        ? 'M42 64 Q50 69 58 64'
        : config.face === 'FOCUS'
          ? 'M42 65 H58'
          : 'M44 65 Q50 67 56 65';
  return (
    <>
      <Brows config={config} />
      <Eye cx={40} kind={config.eyes} wink={winkLeft} />
      <Eye cx={60} kind={config.eyes} wink={false} />
      <path d="M50 56 Q51 60 49 62" stroke="#1a1210" strokeWidth="1.4" fill="none" opacity="0.45" />
      <path d={mouth} stroke="#1a1210" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </>
  );
}

function Outfit({ config }: { config: AvatarCharacterConfig }) {
  const colors = AVATAR_OUTFIT_COLOR_HEX[config.outfitColor];
  const body = (
    <>
      <path d="M20 120 Q50 90 80 120" fill={colors.primary} />
      <path d="M36 102 L50 88 L64 102" fill={colors.secondary} />
    </>
  );
  switch (config.outfit) {
    case 'CHITENJE':
      return (
        <>
          {body}
          <path d="M22 118 Q50 98 78 118" fill="none" stroke={colors.secondary} strokeWidth="3" />
        </>
      );
    case 'OVERALLS':
      return (
        <>
          {body}
          <path d="M42 92 V118 M58 92 V118" stroke={colors.secondary} strokeWidth="3" />
        </>
      );
    case 'BLAZER':
      return (
        <>
          {body}
          <path d="M40 90 L50 108 L60 90" fill={colors.secondary} />
        </>
      );
    case 'JERSEY':
      return (
        <>
          {body}
          <circle cx="50" cy="108" r="6" fill={colors.secondary} />
        </>
      );
    case 'APRON':
      return (
        <>
          {body}
          <rect x="38" y="96" width="24" height="22" rx="3" fill={colors.secondary} />
        </>
      );
    case 'SCRUBS':
      return (
        <>
          {body}
          <path d="M46 92 H54 V104 H46 Z" fill={colors.secondary} />
        </>
      );
    case 'HI_VIS':
      return (
        <>
          {body}
          <path d="M28 108 H72" stroke={colors.secondary} strokeWidth="4" />
        </>
      );
    default:
      return body;
  }
}

function Accessory({ config }: { config: AvatarCharacterConfig }) {
  switch (config.accessory) {
    case 'GLASSES':
      return (
        <>
          <circle cx="40" cy="52" r="7.5" fill="none" stroke="#1a1210" strokeWidth="2" />
          <circle cx="60" cy="52" r="7.5" fill="none" stroke="#1a1210" strokeWidth="2" />
          <path d="M47.5 52 H52.5" stroke="#1a1210" strokeWidth="2" />
        </>
      );
    case 'CAP':
      return (
        <>
          <ellipse cx="50" cy="28" rx="23" ry="10" fill="#1f4d3a" />
          <rect x="27" y="28" width="50" height="8" rx="2" fill="#1f4d3a" />
        </>
      );
    case 'HEADPHONES':
      return (
        <>
          <path d="M27 48 Q27 26 50 24 Q73 26 73 48" stroke="#222" strokeWidth="4" fill="none" />
          <rect x="20" y="46" width="11" height="17" rx="4" fill="#222" />
          <rect x="69" y="46" width="11" height="17" rx="4" fill="#222" />
        </>
      );
    case 'BEADS':
      return (
        <>
          {[36, 44, 52, 60, 68].map((x) => (
            <circle key={x} cx={x} cy="80" r="3" fill="#f4c430" />
          ))}
        </>
      );
    case 'EARRINGS':
      return (
        <>
          <circle cx="26" cy="58" r="2.4" fill="#f4c430" />
          <circle cx="74" cy="58" r="2.4" fill="#f4c430" />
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

  return (
    <svg
      viewBox="0 0 100 120"
      className={cn('size-full', className)}
      role="img"
      aria-label={title ?? 'Gobo avatar'}
    >
      <circle cx="50" cy="60" r="48" fill="#e8f2ec" />
      <Outfit config={character} />
      <Head config={character} skin={skin} />
      <ellipse cx="24" cy="54" rx="5" ry="7" fill={skin} />
      <ellipse cx="76" cy="54" rx="5" ry="7" fill={skin} />
      <Hair config={character} />
      <Face config={character} />
      <Accessory config={character} />
    </svg>
  );
}
