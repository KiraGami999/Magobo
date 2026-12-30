/** Layered Gobo character options — unique CVs without a full Bitmoji clone. */

export const AVATAR_SKINS = ['DEEP', 'RICH', 'WARM', 'GOLDEN', 'OLIVE', 'LIGHT'] as const;
export type AvatarSkin = (typeof AVATAR_SKINS)[number];

export const AVATAR_FACE_SHAPES = ['ROUND', 'OVAL', 'SQUARE', 'HEART'] as const;
export type AvatarFaceShape = (typeof AVATAR_FACE_SHAPES)[number];

export const AVATAR_EYES = ['ROUND', 'ALMOND', 'WIDE', 'SLEEPY', 'BRIGHT'] as const;
export type AvatarEyes = (typeof AVATAR_EYES)[number];

export const AVATAR_BROWS = ['SOFT', 'BOLD', 'ARCHED', 'STRAIGHT'] as const;
export type AvatarBrows = (typeof AVATAR_BROWS)[number];

export const AVATAR_HAIRS = [
  'SHORT',
  'AFRO',
  'BRAIDS',
  'CORNROWS',
  'LOCS',
  'BUN',
  'SHAVE',
  'WRAP',
  'FADE',
  'PONYTAIL',
  'TWISTS',
  'HIGH_TOP',
] as const;
export type AvatarHair = (typeof AVATAR_HAIRS)[number];

export const AVATAR_HAIR_COLORS = ['BLACK', 'DARK_BROWN', 'BROWN', 'AUBURN', 'GREY', 'BLONDE'] as const;
export type AvatarHairColor = (typeof AVATAR_HAIR_COLORS)[number];

export const AVATAR_FACES = ['SMILE', 'CALM', 'FOCUS', 'FRIENDLY', 'WINK'] as const;
export type AvatarFace = (typeof AVATAR_FACES)[number];

export const AVATAR_OUTFITS = [
  'CHITENJE',
  'SHIRT',
  'OVERALLS',
  'BLAZER',
  'JERSEY',
  'APRON',
  'SCRUBS',
  'HI_VIS',
  'TEE',
] as const;
export type AvatarOutfit = (typeof AVATAR_OUTFITS)[number];

export const AVATAR_OUTFIT_COLORS = ['FOREST', 'GOLD', 'CLAY', 'SKY', 'INK', 'CREAM'] as const;
export type AvatarOutfitColor = (typeof AVATAR_OUTFIT_COLORS)[number];

export const AVATAR_ACCESSORIES = ['NONE', 'GLASSES', 'CAP', 'HEADPHONES', 'BEADS', 'EARRINGS'] as const;
export type AvatarAccessory = (typeof AVATAR_ACCESSORIES)[number];

export interface AvatarCharacterConfig {
  skin: AvatarSkin;
  faceShape: AvatarFaceShape;
  eyes: AvatarEyes;
  brows: AvatarBrows;
  hair: AvatarHair;
  hairColor: AvatarHairColor;
  face: AvatarFace;
  outfit: AvatarOutfit;
  outfitColor: AvatarOutfitColor;
  accessory: AvatarAccessory;
}

export const DEFAULT_AVATAR_CONFIG: AvatarCharacterConfig = {
  skin: 'RICH',
  faceShape: 'ROUND',
  eyes: 'ROUND',
  brows: 'SOFT',
  hair: 'SHORT',
  hairColor: 'BLACK',
  face: 'SMILE',
  outfit: 'SHIRT',
  outfitColor: 'SKY',
  accessory: 'NONE',
};

export const AVATAR_SKIN_HEX: Record<AvatarSkin, string> = {
  DEEP: '#3b2417',
  RICH: '#6b3f2a',
  WARM: '#8d5524',
  GOLDEN: '#c68642',
  OLIVE: '#a56b3c',
  LIGHT: '#e0ac69',
};

export const AVATAR_HAIR_HEX: Record<AvatarHairColor, string> = {
  BLACK: '#1a1210',
  DARK_BROWN: '#3b2417',
  BROWN: '#5c3a21',
  AUBURN: '#7a3e1d',
  GREY: '#6b6b6b',
  BLONDE: '#c4a35a',
};

export const AVATAR_OUTFIT_HEX: Record<AvatarOutfit, { primary: string; secondary: string }> = {
  CHITENJE: { primary: '#0f6b4c', secondary: '#f4c430' },
  SHIRT: { primary: '#2f6f8f', secondary: '#dceaf2' },
  OVERALLS: { primary: '#3d4f5f', secondary: '#f0c75e' },
  BLAZER: { primary: '#2c2a4a', secondary: '#f5f1e8' },
  JERSEY: { primary: '#b4533a', secondary: '#ffffff' },
  APRON: { primary: '#6b5b4f', secondary: '#e8dcc8' },
  SCRUBS: { primary: '#3d7a8c', secondary: '#e8f4f7' },
  HI_VIS: { primary: '#d97706', secondary: '#fef3c7' },
  TEE: { primary: '#1f4d3a', secondary: '#ffffff' },
};

export const AVATAR_OUTFIT_COLOR_HEX: Record<AvatarOutfitColor, { primary: string; secondary: string }> = {
  FOREST: { primary: '#0f6b4c', secondary: '#d8efe4' },
  GOLD: { primary: '#b8860b', secondary: '#f8edc8' },
  CLAY: { primary: '#b4533a', secondary: '#f6ddd6' },
  SKY: { primary: '#2f6f8f', secondary: '#dceaf2' },
  INK: { primary: '#2c2a4a', secondary: '#e8e6f0' },
  CREAM: { primary: '#8a7355', secondary: '#f5f1e8' },
};

export const AVATAR_OPTION_LABELS = {
  skin: {
    DEEP: 'Deep',
    RICH: 'Rich',
    WARM: 'Warm',
    GOLDEN: 'Golden',
    OLIVE: 'Olive',
    LIGHT: 'Light',
  },
  faceShape: {
    ROUND: 'Round',
    OVAL: 'Oval',
    SQUARE: 'Square',
    HEART: 'Heart',
  },
  eyes: {
    ROUND: 'Round',
    ALMOND: 'Almond',
    WIDE: 'Wide',
    SLEEPY: 'Soft',
    BRIGHT: 'Bright',
  },
  brows: {
    SOFT: 'Soft',
    BOLD: 'Bold',
    ARCHED: 'Arched',
    STRAIGHT: 'Straight',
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
    FADE: 'Fade',
    PONYTAIL: 'Ponytail',
    TWISTS: 'Twists',
    HIGH_TOP: 'High top',
  },
  hairColor: {
    BLACK: 'Black',
    DARK_BROWN: 'Dark brown',
    BROWN: 'Brown',
    AUBURN: 'Auburn',
    GREY: 'Grey',
    BLONDE: 'Blonde',
  },
  face: {
    SMILE: 'Smile',
    CALM: 'Calm',
    FOCUS: 'Focused',
    FRIENDLY: 'Friendly',
    WINK: 'Wink',
  },
  outfit: {
    CHITENJE: 'Chitenje',
    SHIRT: 'Shirt',
    OVERALLS: 'Overalls',
    BLAZER: 'Blazer',
    JERSEY: 'Jersey',
    APRON: 'Apron',
    SCRUBS: 'Scrubs',
    HI_VIS: 'Hi-vis',
    TEE: 'Tee',
  },
  outfitColor: {
    FOREST: 'Forest',
    GOLD: 'Gold',
    CLAY: 'Clay',
    SKY: 'Sky',
    INK: 'Ink',
    CREAM: 'Cream',
  },
  accessory: {
    NONE: 'None',
    GLASSES: 'Glasses',
    CAP: 'Cap',
    HEADPHONES: 'Headphones',
    BEADS: 'Beads',
    EARRINGS: 'Earrings',
  },
} as const;

function pick<T>(values: readonly T[]): T {
  return values[Math.floor(Math.random() * values.length)]!;
}

export function randomAvatarConfig(): AvatarCharacterConfig {
  return {
    skin: pick(AVATAR_SKINS),
    faceShape: pick(AVATAR_FACE_SHAPES),
    eyes: pick(AVATAR_EYES),
    brows: pick(AVATAR_BROWS),
    hair: pick(AVATAR_HAIRS),
    hairColor: pick(AVATAR_HAIR_COLORS),
    face: pick(AVATAR_FACES),
    outfit: pick(AVATAR_OUTFITS),
    outfitColor: pick(AVATAR_OUTFIT_COLORS),
    accessory: pick(AVATAR_ACCESSORIES),
  };
}
