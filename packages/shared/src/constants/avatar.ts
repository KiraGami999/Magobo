/** Snapchat-style Bitmoji options — built for Malawian faces and work clothes. */

export const AVATAR_SKINS = ['DEEP', 'RICH', 'WARM', 'GOLDEN', 'LIGHT'] as const;
export type AvatarSkin = (typeof AVATAR_SKINS)[number];

export const AVATAR_HAIRS = [
  'SHORT',
  'AFRO',
  'BRAIDS',
  'CORNROWS',
  'LOCS',
  'BUN',
  'SHAVE',
  'WRAP',
] as const;
export type AvatarHair = (typeof AVATAR_HAIRS)[number];

export const AVATAR_HAIR_COLORS = ['BLACK', 'DARK_BROWN', 'BROWN', 'AUBURN', 'GREY'] as const;
export type AvatarHairColor = (typeof AVATAR_HAIR_COLORS)[number];

export const AVATAR_FACES = ['SMILE', 'CALM', 'FOCUS', 'FRIENDLY'] as const;
export type AvatarFace = (typeof AVATAR_FACES)[number];

export const AVATAR_OUTFITS = [
  'CHITENJE',
  'SHIRT',
  'OVERALLS',
  'BLAZER',
  'JERSEY',
  'APRON',
] as const;
export type AvatarOutfit = (typeof AVATAR_OUTFITS)[number];

export const AVATAR_ACCESSORIES = ['NONE', 'GLASSES', 'CAP', 'HEADPHONES', 'BEADS'] as const;
export type AvatarAccessory = (typeof AVATAR_ACCESSORIES)[number];

export interface AvatarCharacterConfig {
  skin: AvatarSkin;
  hair: AvatarHair;
  hairColor: AvatarHairColor;
  face: AvatarFace;
  outfit: AvatarOutfit;
  accessory: AvatarAccessory;
}

export const DEFAULT_AVATAR_CONFIG: AvatarCharacterConfig = {
  skin: 'RICH',
  hair: 'SHORT',
  hairColor: 'BLACK',
  face: 'SMILE',
  outfit: 'SHIRT',
  accessory: 'NONE',
};

export const AVATAR_SKIN_HEX: Record<AvatarSkin, string> = {
  DEEP: '#3b2417',
  RICH: '#6b3f2a',
  WARM: '#8d5524',
  GOLDEN: '#c68642',
  LIGHT: '#e0ac69',
};

export const AVATAR_HAIR_HEX: Record<AvatarHairColor, string> = {
  BLACK: '#1a1210',
  DARK_BROWN: '#3b2417',
  BROWN: '#5c3a21',
  AUBURN: '#7a3e1d',
  GREY: '#6b6b6b',
};

export const AVATAR_OUTFIT_HEX: Record<AvatarOutfit, { primary: string; secondary: string }> = {
  CHITENJE: { primary: '#0f6b4c', secondary: '#f4c430' },
  SHIRT: { primary: '#2f6f8f', secondary: '#dceaf2' },
  OVERALLS: { primary: '#3d4f5f', secondary: '#f0c75e' },
  BLAZER: { primary: '#2c2a4a', secondary: '#f5f1e8' },
  JERSEY: { primary: '#b4533a', secondary: '#ffffff' },
  APRON: { primary: '#6b5b4f', secondary: '#e8dcc8' },
};

export const AVATAR_OPTION_LABELS = {
  skin: {
    DEEP: 'Deep',
    RICH: 'Rich',
    WARM: 'Warm',
    GOLDEN: 'Golden',
    LIGHT: 'Light',
  },
  hair: {
    SHORT: 'Short',
    AFRO: 'Afro',
    BRAIDS: 'Braids',
    CORNROWS: 'Cornrows',
    LOCS: 'Locs',
    BUN: 'Bun',
    SHAVE: 'Shaved',
    WRAP: 'Headwrap',
  },
  hairColor: {
    BLACK: 'Black',
    DARK_BROWN: 'Dark brown',
    BROWN: 'Brown',
    AUBURN: 'Auburn',
    GREY: 'Grey',
  },
  face: {
    SMILE: 'Smile',
    CALM: 'Calm',
    FOCUS: 'Focused',
    FRIENDLY: 'Friendly',
  },
  outfit: {
    CHITENJE: 'Chitenje',
    SHIRT: 'Shirt',
    OVERALLS: 'Overalls',
    BLAZER: 'Blazer',
    JERSEY: 'Jersey',
    APRON: 'Apron',
  },
  accessory: {
    NONE: 'None',
    GLASSES: 'Glasses',
    CAP: 'Cap',
    HEADPHONES: 'Headphones',
    BEADS: 'Beads',
  },
} as const;
