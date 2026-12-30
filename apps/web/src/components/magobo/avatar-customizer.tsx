'use client';

import { useState, type ReactNode } from 'react';
import {
  AVATAR_ACCESSORIES,
  AVATAR_BROWS,
  AVATAR_EYES,
  AVATAR_FACE_SHAPES,
  AVATAR_FACES,
  AVATAR_HAIR_COLORS,
  AVATAR_HAIR_HEX,
  AVATAR_HAIRS,
  AVATAR_OPTION_LABELS,
  AVATAR_OUTFIT_COLOR_HEX,
  AVATAR_OUTFIT_COLORS,
  AVATAR_OUTFITS,
  AVATAR_SKIN_HEX,
  AVATAR_SKINS,
  DEFAULT_AVATAR_CONFIG,
  randomAvatarConfig,
  type AvatarCharacterConfig,
} from '@magobo/shared';
import { GoboCharacter } from '@/components/magobo/gobo-character';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type OptionKey = keyof AvatarCharacterConfig;
type TabId = 'look' | 'face' | 'hair' | 'clothes' | 'extra';

const TABS: { id: TabId; label: string }[] = [
  { id: 'look', label: 'Look' },
  { id: 'face', label: 'Face' },
  { id: 'hair', label: 'Hair' },
  { id: 'clothes', label: 'Clothes' },
  { id: 'extra', label: 'Extra' },
];

function optionLabel(key: OptionKey, value: string): string {
  const group = AVATAR_OPTION_LABELS[key] as Record<string, string>;
  return group[value] ?? value;
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'min-h-10 rounded-full border px-3 text-xs font-medium',
        selected ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted',
      )}
    >
      {children}
    </button>
  );
}

function Swatch({
  selected,
  color,
  label,
  onClick,
}: {
  selected: boolean;
  color: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={selected}
      className={cn(
        'flex min-h-11 items-center gap-2 rounded-full border px-2 pr-3 text-xs font-medium',
        selected ? 'border-primary ring-primary/30 ring-2' : 'hover:bg-muted',
      )}
    >
      <span className="size-6 rounded-full border" style={{ backgroundColor: color }} />
      {label}
    </button>
  );
}

function PreviewOption({
  current,
  patch,
  selected,
  label,
  onClick,
}: {
  current: AvatarCharacterConfig;
  patch: Partial<AvatarCharacterConfig>;
  selected: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex min-h-11 min-w-[4.5rem] flex-col items-center gap-1 rounded-2xl border p-2 text-[11px] font-medium',
        selected ? 'border-primary bg-accent' : 'hover:bg-muted',
      )}
    >
      <span className="size-14 overflow-hidden rounded-2xl">
        <GoboCharacter config={{ ...current, ...patch }} title={label} />
      </span>
      {label}
    </button>
  );
}

export function AvatarCustomizer({
  value,
  onChange,
}: {
  value: AvatarCharacterConfig;
  onChange: (next: AvatarCharacterConfig) => void;
}) {
  const current = value ?? DEFAULT_AVATAR_CONFIG;
  const [tab, setTab] = useState<TabId>('look');

  function setField<K extends OptionKey>(key: K, next: AvatarCharacterConfig[K]) {
    onChange({ ...current, [key]: next });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <div className="bg-muted flex size-44 items-center justify-center overflow-hidden rounded-[2rem] border sm:size-48">
          <GoboCharacter config={current} className="size-40 sm:size-44" title="Your Gobo character" />
        </div>
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <p className="text-sm font-medium">This face is your CV</p>
            <p className="text-muted-foreground mt-1 text-xs">
              Mix skin, eyes, hair, and clothes until it feels like you. Everyone on Magobo should look different.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => onChange(randomAvatarConfig())}>
              Surprise me
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange({ ...DEFAULT_AVATAR_CONFIG })}>
              Reset
            </Button>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Character options">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  'min-h-10 rounded-full border px-3 text-xs font-semibold',
                  tab === item.id ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {tab === 'look' ? (
        <div className="space-y-4">
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Skin</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_SKINS.map((skin) => (
                <Swatch
                  key={skin}
                  selected={current.skin === skin}
                  color={AVATAR_SKIN_HEX[skin]}
                  label={optionLabel('skin', skin)}
                  onClick={() => setField('skin', skin)}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Face shape</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_FACE_SHAPES.map((shape) => (
                <PreviewOption
                  key={shape}
                  current={current}
                  patch={{ faceShape: shape }}
                  selected={current.faceShape === shape}
                  label={optionLabel('faceShape', shape)}
                  onClick={() => setField('faceShape', shape)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'face' ? (
        <div className="space-y-4">
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Eyes</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_EYES.map((eyes) => (
                <PreviewOption
                  key={eyes}
                  current={current}
                  patch={{ eyes }}
                  selected={current.eyes === eyes}
                  label={optionLabel('eyes', eyes)}
                  onClick={() => setField('eyes', eyes)}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Brows</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_BROWS.map((brows) => (
                <Chip key={brows} selected={current.brows === brows} onClick={() => setField('brows', brows)}>
                  {optionLabel('brows', brows)}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Expression</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_FACES.map((face) => (
                <PreviewOption
                  key={face}
                  current={current}
                  patch={{ face }}
                  selected={current.face === face}
                  label={optionLabel('face', face)}
                  onClick={() => setField('face', face)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'hair' ? (
        <div className="space-y-4">
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Hair</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_HAIRS.map((hair) => (
                <PreviewOption
                  key={hair}
                  current={current}
                  patch={{ hair }}
                  selected={current.hair === hair}
                  label={optionLabel('hair', hair)}
                  onClick={() => setField('hair', hair)}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Hair colour</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_HAIR_COLORS.map((hairColor) => (
                <Swatch
                  key={hairColor}
                  selected={current.hairColor === hairColor}
                  color={AVATAR_HAIR_HEX[hairColor]}
                  label={optionLabel('hairColor', hairColor)}
                  onClick={() => setField('hairColor', hairColor)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'clothes' ? (
        <div className="space-y-4">
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Outfit</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_OUTFITS.map((outfit) => (
                <PreviewOption
                  key={outfit}
                  current={current}
                  patch={{ outfit }}
                  selected={current.outfit === outfit}
                  label={optionLabel('outfit', outfit)}
                  onClick={() => setField('outfit', outfit)}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Colour</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_OUTFIT_COLORS.map((outfitColor) => (
                <Swatch
                  key={outfitColor}
                  selected={current.outfitColor === outfitColor}
                  color={AVATAR_OUTFIT_COLOR_HEX[outfitColor].primary}
                  label={optionLabel('outfitColor', outfitColor)}
                  onClick={() => setField('outfitColor', outfitColor)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'extra' ? (
        <div>
          <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Accessory</p>
          <div className="flex flex-wrap gap-2">
            {AVATAR_ACCESSORIES.map((accessory) => (
              <PreviewOption
                key={accessory}
                current={current}
                patch={{ accessory }}
                selected={current.accessory === accessory}
                label={optionLabel('accessory', accessory)}
                onClick={() => setField('accessory', accessory)}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
