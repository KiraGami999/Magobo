import { z } from 'zod';
import {
  AVATAR_ACCESSORIES,
  AVATAR_BROWS,
  AVATAR_EYES,
  AVATAR_FACE_SHAPES,
  AVATAR_FACES,
  AVATAR_HAIR_COLORS,
  AVATAR_HAIRS,
  AVATAR_OUTFIT_COLORS,
  AVATAR_OUTFITS,
  AVATAR_SKINS,
  DEFAULT_AVATAR_CONFIG,
  type AvatarCharacterConfig,
} from '../constants/avatar';

const knownKeys = [
  'skin',
  'faceShape',
  'eyes',
  'brows',
  'hair',
  'hairColor',
  'face',
  'outfit',
  'outfitColor',
  'accessory',
] as const;

export const avatarCharacterSchema = z.object({
  skin: z.enum(AVATAR_SKINS),
  faceShape: z.enum(AVATAR_FACE_SHAPES).default(DEFAULT_AVATAR_CONFIG.faceShape),
  eyes: z.enum(AVATAR_EYES).default(DEFAULT_AVATAR_CONFIG.eyes),
  brows: z.enum(AVATAR_BROWS).default(DEFAULT_AVATAR_CONFIG.brows),
  hair: z.enum(AVATAR_HAIRS),
  hairColor: z.enum(AVATAR_HAIR_COLORS),
  face: z.enum(AVATAR_FACES),
  outfit: z.enum(AVATAR_OUTFITS),
  outfitColor: z.enum(AVATAR_OUTFIT_COLORS).default(DEFAULT_AVATAR_CONFIG.outfitColor),
  accessory: z.enum(AVATAR_ACCESSORIES),
});

export type AvatarCharacterInput = z.infer<typeof avatarCharacterSchema>;

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

/** Accepts older 6-field configs and fills new options with defaults. */
export function parseAvatarConfig(value: unknown): AvatarCharacterConfig {
  const record = asRecord(value);
  const merged = record ? { ...DEFAULT_AVATAR_CONFIG, ...record } : { ...DEFAULT_AVATAR_CONFIG };
  const parsed = avatarCharacterSchema.safeParse(merged);
  if (parsed.success) return parsed.data;

  const fallback = { ...DEFAULT_AVATAR_CONFIG };
  if (!record) return fallback;
  for (const key of knownKeys) {
    const candidate = avatarCharacterSchema.shape[key].safeParse(record[key] ?? DEFAULT_AVATAR_CONFIG[key]);
    if (candidate.success) {
      Object.assign(fallback, { [key]: candidate.data });
    }
  }
  return fallback;
}
