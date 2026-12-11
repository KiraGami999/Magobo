import 'server-only';
import { prisma } from '@magobo/db';
import {
  PLAN_RANK,
  parseAvatarConfig,
  type DiscoverPeopleInput,
  type PaginatedResult,
  type PersonCard,
  type SubscriptionPlanId,
} from '@magobo/shared';
import { buildPhotoUrl } from '@/server/serializers/profile';

function planOf(plan: SubscriptionPlanId | undefined, status: string | undefined): SubscriptionPlanId {
  if (status === 'ACTIVE' && plan) return plan;
  return 'FREE';
}

export async function discoverPeople(input: DiscoverPeopleInput): Promise<PaginatedResult<PersonCard>> {
  const page = input.page ?? 1;
  const pageSize = input.pageSize ?? 20;
  const skill = input.skill?.trim();
  const city = input.city?.trim();
  const q = input.q?.trim();

  const people = await prisma.user.findMany({
    where: {
      deletedAt: null,
      status: 'ACTIVE',
      roles: { has: 'SERVICE_PROVIDER' },
      userProfile: {
        is: {
          ...(city ? { locationCity: { equals: city, mode: 'insensitive' } } : {}),
          ...(input.expertise ? { expertiseLevel: input.expertise } : {}),
          ...(skill ? { skills: { has: skill } } : {}),
        },
      },
      ...(q
        ? {
            OR: [
              { fullName: { contains: q, mode: 'insensitive' } },
              { userProfile: { is: { headline: { contains: q, mode: 'insensitive' } } } },
            ],
          }
        : {}),
    },
    select: {
      id: true,
      fullName: true,
      userProfile: true,
      kycCase: { select: { status: true } },
      subscription: true,
    },
    take: 200,
  });

  const cards: PersonCard[] = people.map((person) => {
    const profile = person.userProfile;
    const plan = planOf(person.subscription?.plan, person.subscription?.status);
    return {
      userId: person.id,
      fullName: person.fullName,
      headline: profile?.headline ?? null,
      city: profile?.locationCity ?? null,
      photoUrl: buildPhotoUrl(person.id, Boolean(profile?.photoStorageKey)),
      avatarStyle: profile?.avatarStyle ?? 'NYANJA',
      avatarConfig: parseAvatarConfig(profile?.avatarConfig),
      expertiseLevel: profile?.expertiseLevel ?? 'LEARNING',
      educationNote: profile?.educationNote ?? null,
      skills: profile?.skills ?? [],
      averageRating: profile?.averageRating ?? 0,
      reviewCount: profile?.reviewCount ?? 0,
      completedGigsCount: profile?.completedGigsCount ?? 0,
      kycVerified: person.kycCase?.status === 'VERIFIED',
      plan,
      sponsored: PLAN_RANK[plan] > 0,
      mapVisible: profile?.mapVisible ?? false,
    };
  });

  cards.sort((a, b) => {
    const planDelta = PLAN_RANK[b.plan] - PLAN_RANK[a.plan];
    if (planDelta !== 0) return planDelta;
    if (b.averageRating !== a.averageRating) return b.averageRating - a.averageRating;
    if (b.reviewCount !== a.reviewCount) return b.reviewCount - a.reviewCount;
    return b.completedGigsCount - a.completedGigsCount;
  });

  const totalItems = cards.length;
  const start = (page - 1) * pageSize;
  return {
    items: cards.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems,
    totalPages: Math.ceil(totalItems / pageSize) || 1,
  };
}
