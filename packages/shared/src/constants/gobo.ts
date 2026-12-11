/** User-facing vocabulary. Database tables stay `Gig`; people say Gobo. */
export const GOBO = {
  unit: 'Gobo',
  plural: 'Gobos',
  find: 'Find a Gobo',
  post: 'Post a Gobo',
  chat: 'Gobo Chat',
  map: 'Gobo Map',
  people: 'Compare people',
} as const;

export const EXPERTISE_LEVELS = ['LEARNING', 'LUSO', 'CREDENTIALED', 'UKATSWIRI'] as const;
export type ExpertiseLevel = (typeof EXPERTISE_LEVELS)[number];

export const AVATAR_STYLES = ['CHIMANGA', 'NYANJA', 'MOTO', 'NTHAKA', 'MKAKA'] as const;
export type AvatarStyle = (typeof AVATAR_STYLES)[number];

export const SUBSCRIPTION_PLANS = ['FREE', 'LUSO', 'UKATSWIRI', 'BIZINESI'] as const;
export type SubscriptionPlanId = (typeof SUBSCRIPTION_PLANS)[number];

export const EXPERTISE_COPY: Record<
  ExpertiseLevel,
  { label: string; chichewa: string; description: string }
> = {
  LEARNING: {
    label: 'Learning',
    chichewa: 'Wophunzira',
    description: 'Student, trainee, or just starting — still welcome on Magobo.',
  },
  LUSO: {
    label: 'Luso',
    chichewa: 'Luso',
    description: 'Skill from practice: the everyday freelancer, artisan, or helper.',
  },
  CREDENTIALED: {
    label: 'Papers',
    chichewa: 'Ziphaso',
    description: 'Diploma, degree, or trade certificate in this work.',
  },
  UKATSWIRI: {
    label: 'Ukatswiri',
    chichewa: 'Ukatswiri',
    description: 'Specialist — masters, PhD, licence, or recognised master of the craft.',
  },
};

export const AVATAR_COPY: Record<AvatarStyle, { label: string; meaning: string; className: string }> = {
  CHIMANGA: {
    label: 'Chimanga',
    meaning: 'Maize gold — land, food, growing.',
    className: 'bg-[#c4a35a] text-[#2a2110]',
  },
  NYANJA: {
    label: 'Nyanja',
    meaning: 'Lake blue — water, travel, connecting.',
    className: 'bg-[#2f6f8f] text-white',
  },
  MOTO: {
    label: 'Moto',
    meaning: 'Fire — building, energy, making.',
    className: 'bg-[#b4533a] text-white',
  },
  NTHAKA: {
    label: 'Nthaka',
    meaning: 'Soil green — trades, home, hands.',
    className: 'bg-[#4a6b4f] text-white',
  },
  MKAKA: {
    label: 'Mkaka',
    meaning: 'Cream — teaching, offices, professional work.',
    className: 'bg-[#6b5b4f] text-white',
  },
};

export const PLAN_RANK: Record<SubscriptionPlanId, number> = {
  FREE: 0,
  LUSO: 1,
  UKATSWIRI: 2,
  BIZINESI: 3,
};

/** Monthly prices in integer tambala (minor MWK). Billing is not charged yet. */
export const SUBSCRIPTION_PLANS_COPY: Record<
  SubscriptionPlanId,
  {
    name: string;
    priceMinor: number;
    tagline: string;
    perks: string[];
    mapBoost: boolean;
    sponsoredSlots: number;
    ads: boolean;
  }
> = {
  FREE: {
    name: 'Moyo',
    priceMinor: 0,
    tagline: 'Start for free. Appear, post a Gobo, chat.',
    perks: ['City avatar on the map', 'Post and find Gobos', 'Gobo Chat', 'Ratings'],
    mapBoost: false,
    sponsoredSlots: 0,
    ads: false,
  },
  LUSO: {
    name: 'Luso',
    priceMinor: 250_000,
    tagline: 'Skill that gets seen — boosted avatar, one sponsored Gobo.',
    perks: ['Boosted map avatar', 'Higher in Compare people', '1 sponsored Gobo', 'Priority support later'],
    mapBoost: true,
    sponsoredSlots: 1,
    ads: false,
  },
  UKATSWIRI: {
    name: 'Ukatswiri',
    priceMinor: 750_000,
    tagline: 'For specialists — PhD, licensed, master of the craft.',
    perks: ['Specialist spotlight', 'Sponsored Gobos', 'Ads on Find a Gobo', 'Top of local compare'],
    mapBoost: true,
    sponsoredSlots: 3,
    ads: true,
  },
  BIZINESI: {
    name: 'Bizinesi',
    priceMinor: 1_500_000,
    tagline: 'Shops, contractors, and teams that need ads.',
    perks: ['Business ads', 'Many sponsored Gobos', 'Team-ready later', 'Map + compare priority'],
    mapBoost: true,
    sponsoredSlots: 10,
    ads: true,
  },
};

export const BILLING_MOCK_DISCLAIMER =
  'Magobo does not take money yet. Picking a plan only sets your visibility for ads and ranking. You will not be charged until PayChangu billing is switched on.';
