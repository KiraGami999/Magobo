'use client';

import {
  AVATAR_ACCESSORIES,
  AVATAR_FACES,
  AVATAR_HAIR_COLORS,
  AVATAR_HAIRS,
  AVATAR_OPTION_LABELS,
  AVATAR_OUTFITS,
  AVATAR_SKINS,
  DEFAULT_AVATAR_CONFIG,
  type AvatarCharacterConfig,
} from '@magobo/shared';
import { GoboCharacter } from '@/components/magobo/gobo-character';
import { cn } from '@/lib/utils';

type OptionKey = keyof AvatarCharacterConfig;

const SECTIONS: { key: OptionKey; label: string; values: readonly string[] }[] = [
  { key: 'skin', label: 'Skin', values: AVATAR_SKINS },
  { key: 'hair', label: 'Hair', values: AVATAR_HAIRS },
  { key: 'hairColor', label: 'Hair colour', values: AVATAR_HAIR_COLORS },
  { key: 'face', label: 'Face', values: AVATAR_FACES },
  { key: 'outfit', label: 'Outfit', values: AVATAR_OUTFITS },
  { key: 'accessory', label: 'Accessory', values: AVATAR_ACCESSORIES },
];

function optionLabel(key: OptionKey, value: string): string {
  const group = AVATAR_OPTION_LABELS[key] as Record<string, string>;
  return group[value] ?? value;
}

export function AvatarCustomizer({
  value,
  onChange,
}: {
  value: AvatarCharacterConfig;
  onChange: (next: AvatarCharacterConfig) => void;
}) {
  const current = value ?? DEFAULT_AVATAR_CONFIG;

  return (
    <div className="grid gap-6 sm:grid-cols-[10rem_1fr]">
      <div className="bg-muted mx-auto flex size-40 items-center justify-center overflow-hidden rounded-full border sm:mx-0 sm:size-44">
        <GoboCharacter config={current} className="size-36 sm:size-40" />
      </div>
      <div className="space-y-4">
        <p className="text-sm font-medium">Build your Gobo character</p>
        <p className="text-muted-foreground text-xs">
          Like Snapchat Bitmoji — this face is your CV on the map. Pick skin, hair, outfit, then save.
        </p>
        {SECTIONS.map((section) => (
          <div key={section.key}>
            <p className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">
              {section.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {section.values.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onChange({ ...current, [section.key]: option })}
                  className={cn(
                    'min-h-10 rounded-full border px-3 text-xs font-medium',
                    current[section.key] === option
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'hover:bg-muted',
                  )}
                >
                  {optionLabel(section.key, option)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
