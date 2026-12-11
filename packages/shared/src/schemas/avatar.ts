import { z } from 'zod';
import {
  AVATAR_ACCESSORIES,
  AVATAR_FACES,
  AVATAR_HAIR_COLORS,
  AVATAR_HAIRS,
  AVATAR_OUTFITS,
  AVATAR_SKINS,
  DEFAULT_AVATAR_CONFIG,
  type AvatarCharacterConfig,
} from '../constants/avatar';

export const avatarCharacterSchema = z.object({
  skin: z.enum(AVATAR_SKINS),
  hair: z.enum(AVATAR_HAIRS),
  hairColor: z.enum(AVATAR_HAIR_COLORS),
  face: z.enum(AVATAR_FACES),
  outfit: z.enum(AVATAR_OUTFITS),
  accessory: z.enum(AVATAR_ACCESSORIES),
});

export type AvatarCharacterInput = z.infer<typeof avatarCharacterSchema>;

export function parseAvatarConfig(value: unknown): AvatarCharacterConfig {
  const parsed = avatarCharacterSchema.safeParse(value);
  return parsed.success ? parsed.data : { ...DEFAULT_AVATAR_CONFIG };
}
