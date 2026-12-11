import { hash } from 'bcryptjs';
import { PrismaClient, type ExpertiseLevel, type SubscriptionPlan } from '../generated/client';

const prisma = new PrismaClient();

const ADMIN_EMAIL = 'admin@magobo.mw';
const ADMIN_PASSWORD = 'MagoboAdmin1!';

const categories = [
  {
    name: 'Home Services',
    slug: 'home-services',
    description: 'Cleaning, repairs, maintenance, and household help.',
    children: [
      { name: 'Cleaning', slug: 'cleaning' },
      { name: 'Plumbing', slug: 'plumbing' },
      { name: 'Electrical', slug: 'electrical' },
      { name: 'Gardening', slug: 'gardening' },
    ],
  },
  {
    name: 'Professional Services',
    slug: 'professional-services',
    description: 'Business, legal, accounting, and consulting work.',
    children: [
      { name: 'Accounting', slug: 'accounting' },
      { name: 'Legal', slug: 'legal' },
      { name: 'Consulting', slug: 'consulting' },
      { name: 'Marketing', slug: 'marketing' },
    ],
  },
  {
    name: 'Creative & Design',
    slug: 'creative-design',
    description: 'Graphic design, photography, video, and content creation.',
    children: [
      { name: 'Graphic Design', slug: 'graphic-design' },
      { name: 'Photography', slug: 'photography' },
      { name: 'Video Production', slug: 'video-production' },
      { name: 'Writing', slug: 'writing' },
    ],
  },
  {
    name: 'Technology',
    slug: 'technology',
    description: 'Software development, IT support, and digital services.',
    children: [
      { name: 'Web Development', slug: 'web-development' },
      { name: 'Mobile Development', slug: 'mobile-development' },
      { name: 'IT Support', slug: 'it-support' },
      { name: 'Data Analysis', slug: 'data-analysis' },
    ],
  },
  {
    name: 'Events & Hospitality',
    slug: 'events-hospitality',
    description: 'Catering, event planning, and hospitality services.',
    children: [
      { name: 'Catering', slug: 'catering' },
      { name: 'Event Planning', slug: 'event-planning' },
      { name: 'Event Photography', slug: 'events-photography' },
    ],
  },
  {
    name: 'Transport & Delivery',
    slug: 'transport-delivery',
    description: 'Moving, courier, and delivery services.',
    children: [
      { name: 'Courier', slug: 'courier' },
      { name: 'Moving', slug: 'moving' },
      { name: 'Ride Services', slug: 'ride-services' },
    ],
  },
  {
    name: 'Education',
    slug: 'education',
    description: 'Tutoring, coaching, and teaching.',
    children: [
      { name: 'Tutoring', slug: 'tutoring' },
      { name: 'Language Coaching', slug: 'language-coaching' },
    ],
  },
];

type DemoPerson = {
  email: string;
  fullName: string;
  headline: string;
  skills: string[];
  expertiseLevel: ExpertiseLevel;
  educationNote?: string;
  plan: SubscriptionPlan;
  averageRating: number;
  reviewCount: number;
  completedGigsCount: number;
  avatarConfig: Record<string, string>;
  avatarStyle: 'CHIMANGA' | 'NYANJA' | 'MOTO' | 'NTHAKA' | 'MKAKA';
};

const LILONGWE_PEOPLE: DemoPerson[] = [
  {
    email: 'tamara.banda@demo.magobo.mw',
    fullName: 'Tamara Banda',
    headline: 'MSCE maths tutor · Area 25',
    skills: ['Tutoring', 'Maths', 'Exam prep'],
    expertiseLevel: 'LUSO',
    educationNote: 'MSCE + teaching diploma',
    plan: 'LUSO',
    averageRating: 4.8,
    reviewCount: 24,
    completedGigsCount: 31,
    avatarStyle: 'MKAKA',
    avatarConfig: {
      skin: 'RICH',
      hair: 'BRAIDS',
      hairColor: 'BLACK',
      face: 'SMILE',
      outfit: 'BLAZER',
      accessory: 'GLASSES',
    },
  },
  {
    email: 'chikondi.phiri@demo.magobo.mw',
    fullName: 'Chikondi Phiri',
    headline: 'Plumber & pipe fixer · Kawale',
    skills: ['Plumbing', 'Repairs', 'Water tanks'],
    expertiseLevel: 'LUSO',
    educationNote: 'City & Guilds plumbing',
    plan: 'FREE',
    averageRating: 4.5,
    reviewCount: 18,
    completedGigsCount: 42,
    avatarStyle: 'NTHAKA',
    avatarConfig: {
      skin: 'DEEP',
      hair: 'SHORT',
      hairColor: 'BLACK',
      face: 'FOCUS',
      outfit: 'OVERALLS',
      accessory: 'NONE',
    },
  },
  {
    email: 'grace.mwale@demo.magobo.mw',
    fullName: 'Dr Grace Mwale',
    headline: 'PhD education coach · City Centre',
    skills: ['Tutoring', 'Curriculum', 'Teacher training'],
    expertiseLevel: 'UKATSWIRI',
    educationNote: 'PhD Education, UNIMA',
    plan: 'UKATSWIRI',
    averageRating: 4.9,
    reviewCount: 37,
    completedGigsCount: 56,
    avatarStyle: 'MKAKA',
    avatarConfig: {
      skin: 'WARM',
      hair: 'BUN',
      hairColor: 'DARK_BROWN',
      face: 'CALM',
      outfit: 'BLAZER',
      accessory: 'BEADS',
    },
  },
  {
    email: 'yusuf.osman@demo.magobo.mw',
    fullName: 'Yusuf Osman',
    headline: 'Web & mobile apps · Area 10',
    skills: ['Web Development', 'React', 'IT Support'],
    expertiseLevel: 'CREDENTIALED',
    educationNote: 'BSc Computer Science',
    plan: 'LUSO',
    averageRating: 4.6,
    reviewCount: 15,
    completedGigsCount: 22,
    avatarStyle: 'NYANJA',
    avatarConfig: {
      skin: 'GOLDEN',
      hair: 'SHORT',
      hairColor: 'BLACK',
      face: 'FRIENDLY',
      outfit: 'SHIRT',
      accessory: 'HEADPHONES',
    },
  },
  {
    email: 'amina.chirwa@demo.magobo.mw',
    fullName: 'Amina Chirwa',
    headline: 'Catering for weddings · Area 18',
    skills: ['Catering', 'Events', 'Nsima feasts'],
    expertiseLevel: 'LUSO',
    plan: 'FREE',
    averageRating: 4.7,
    reviewCount: 29,
    completedGigsCount: 40,
    avatarStyle: 'CHIMANGA',
    avatarConfig: {
      skin: 'RICH',
      hair: 'WRAP',
      hairColor: 'BLACK',
      face: 'SMILE',
      outfit: 'CHITENJE',
      accessory: 'BEADS',
    },
  },
  {
    email: 'blessings.nkosi@demo.magobo.mw',
    fullName: 'Blessings Nkosi',
    headline: 'Student electrician · Biwi',
    skills: ['Electrical', 'Wiring'],
    expertiseLevel: 'LEARNING',
    educationNote: 'TEVETA trainee',
    plan: 'FREE',
    averageRating: 4.2,
    reviewCount: 6,
    completedGigsCount: 8,
    avatarStyle: 'MOTO',
    avatarConfig: {
      skin: 'DEEP',
      hair: 'AFRO',
      hairColor: 'BLACK',
      face: 'FRIENDLY',
      outfit: 'JERSEY',
      accessory: 'CAP',
    },
  },
];

const DEMO_GOBOS = [
  {
    email: 'client.lilongwe@demo.magobo.mw',
    title: 'Need MSCE maths tutor for Form 3',
    description:
      'Looking for a patient tutor in Lilongwe Area 25 for evening MSCE maths. Twice a week, MWK budget flexible.',
    categorySlug: 'tutoring',
    budgetMaxMinor: 80_000_00,
  },
  {
    email: 'client.lilongwe@demo.magobo.mw',
    title: 'Fix leaking kitchen pipes in Kawale',
    description: 'Kitchen sink and outdoor tap leak. Need a plumber who can come this week in Lilongwe.',
    categorySlug: 'plumbing',
    budgetMaxMinor: 45_000_00,
  },
  {
    email: 'client.lilongwe@demo.magobo.mw',
    title: 'Build a small shop website',
    description: 'Local grocery in Area 10 needs a simple website with WhatsApp order button — keep talk on Magobo.',
    categorySlug: 'web-development',
    budgetMaxMinor: 250_000_00,
  },
  {
    email: 'client.lilongwe@demo.magobo.mw',
    title: 'Wedding catering for 80 guests',
    description: 'Saturday catering in Area 18 — nsima, chicken, veg. Prefer someone with reviews.',
    categorySlug: 'catering',
    budgetMaxMinor: 450_000_00,
  },
];

async function seedCategories() {
  for (const parent of categories) {
    const { children, ...parentData } = parent;
    const created = await prisma.serviceCategory.upsert({
      where: { slug: parentData.slug },
      update: { name: parentData.name, description: parentData.description },
      create: parentData,
    });

    for (const child of children) {
      await prisma.serviceCategory.upsert({
        where: { slug: child.slug },
        update: { name: child.name, parentId: created.id },
        create: { ...child, parentId: created.id },
      });
    }
  }
}

async function seedAdmin(passwordHash: string) {
  const admin = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: {
      fullName: 'Magobo Admin',
      passwordHash,
      roles: ['ADMIN', 'INDIVIDUAL'],
      status: 'ACTIVE',
      emailVerifiedAt: new Date(),
    },
    create: {
      email: ADMIN_EMAIL,
      fullName: 'Magobo Admin',
      passwordHash,
      roles: ['ADMIN', 'INDIVIDUAL'],
      status: 'ACTIVE',
      emailVerifiedAt: new Date(),
    },
  });

  await prisma.subscription.upsert({
    where: { userId: admin.id },
    update: { plan: 'BIZINESI', status: 'ACTIVE', billingMocked: true },
    create: { userId: admin.id, plan: 'BIZINESI', status: 'ACTIVE', billingMocked: true },
  });

  return admin;
}

async function seedLilongwePeople(passwordHash: string) {
  for (const person of LILONGWE_PEOPLE) {
    const user = await prisma.user.upsert({
      where: { email: person.email },
      update: {
        fullName: person.fullName,
        passwordHash,
        roles: ['INDIVIDUAL', 'SERVICE_PROVIDER'],
        status: 'ACTIVE',
        emailVerifiedAt: new Date(),
      },
      create: {
        email: person.email,
        fullName: person.fullName,
        passwordHash,
        roles: ['INDIVIDUAL', 'SERVICE_PROVIDER'],
        status: 'ACTIVE',
        emailVerifiedAt: new Date(),
      },
    });

    await prisma.userProfile.upsert({
      where: { userId: user.id },
      update: {
        headline: person.headline,
        locationCity: 'Lilongwe',
        locationCountry: 'Malawi',
        skills: person.skills,
        expertiseLevel: person.expertiseLevel,
        educationNote: person.educationNote,
        avatarStyle: person.avatarStyle,
        avatarConfig: person.avatarConfig,
        mapVisible: true,
        onboardingCompletedAt: new Date(),
        averageRating: person.averageRating,
        reviewCount: person.reviewCount,
        completedGigsCount: person.completedGigsCount,
        availability: 'AVAILABLE',
      },
      create: {
        userId: user.id,
        headline: person.headline,
        locationCity: 'Lilongwe',
        locationCountry: 'Malawi',
        skills: person.skills,
        expertiseLevel: person.expertiseLevel,
        educationNote: person.educationNote,
        avatarStyle: person.avatarStyle,
        avatarConfig: person.avatarConfig,
        mapVisible: true,
        onboardingCompletedAt: new Date(),
        averageRating: person.averageRating,
        reviewCount: person.reviewCount,
        completedGigsCount: person.completedGigsCount,
        availability: 'AVAILABLE',
      },
    });

    await prisma.kycCase.upsert({
      where: { userId: user.id },
      update: { status: 'VERIFIED', reviewedAt: new Date() },
      create: { userId: user.id, status: 'VERIFIED', reviewedAt: new Date() },
    });

    await prisma.subscription.upsert({
      where: { userId: user.id },
      update: { plan: person.plan, status: 'ACTIVE', billingMocked: true },
      create: { userId: user.id, plan: person.plan, status: 'ACTIVE', billingMocked: true },
    });
  }
}

async function seedLilongweGobos(passwordHash: string) {
  const client = await prisma.user.upsert({
    where: { email: 'client.lilongwe@demo.magobo.mw' },
    update: {
      fullName: 'Patrick Kalua',
      passwordHash,
      roles: ['INDIVIDUAL'],
      status: 'ACTIVE',
      emailVerifiedAt: new Date(),
    },
    create: {
      email: 'client.lilongwe@demo.magobo.mw',
      fullName: 'Patrick Kalua',
      passwordHash,
      roles: ['INDIVIDUAL'],
      status: 'ACTIVE',
      emailVerifiedAt: new Date(),
    },
  });

  await prisma.userProfile.upsert({
    where: { userId: client.id },
    update: {
      locationCity: 'Lilongwe',
      locationCountry: 'Malawi',
      headline: 'Hiring help in Lilongwe',
      mapVisible: false,
      avatarStyle: 'NYANJA',
      avatarConfig: {
        skin: 'WARM',
        hair: 'SHORT',
        hairColor: 'BLACK',
        face: 'CALM',
        outfit: 'SHIRT',
        accessory: 'NONE',
      },
    },
    create: {
      userId: client.id,
      locationCity: 'Lilongwe',
      locationCountry: 'Malawi',
      headline: 'Hiring help in Lilongwe',
      mapVisible: false,
      avatarStyle: 'NYANJA',
      avatarConfig: {
        skin: 'WARM',
        hair: 'SHORT',
        hairColor: 'BLACK',
        face: 'CALM',
        outfit: 'SHIRT',
        accessory: 'NONE',
      },
    },
  });

  for (const gobo of DEMO_GOBOS) {
    const category = await prisma.serviceCategory.findUnique({ where: { slug: gobo.categorySlug } });
    if (!category) continue;

    const existing = await prisma.gig.findFirst({
      where: {
        ownerUserId: client.id,
        title: gobo.title,
        deletedAt: null,
      },
    });

    if (existing) {
      await prisma.gig.update({
        where: { id: existing.id },
        data: {
          description: gobo.description,
          categoryId: category.id,
          status: 'RECEIVING_PROPOSALS',
          budgetMaxMinor: gobo.budgetMaxMinor,
          currency: 'MWK',
          locationCity: 'Lilongwe',
          locationCountry: 'Malawi',
          publishedAt: existing.publishedAt ?? new Date(),
        },
      });
      continue;
    }

    await prisma.gig.create({
      data: {
        ownerUserId: client.id,
        categoryId: category.id,
        title: gobo.title,
        description: gobo.description,
        status: 'RECEIVING_PROPOSALS',
        budgetMaxMinor: gobo.budgetMaxMinor,
        currency: 'MWK',
        locationCity: 'Lilongwe',
        locationCountry: 'Malawi',
        publishedAt: new Date(),
      },
    });
  }
}

async function main() {
  const passwordHash = await hash(ADMIN_PASSWORD, 12);

  await seedCategories();
  await seedAdmin(passwordHash);
  await seedLilongwePeople(passwordHash);
  await seedLilongweGobos(passwordHash);

  console.log('Seed complete.');
  console.log('');
  console.log('Admin portal login');
  console.log(`  email:    ${ADMIN_EMAIL}`);
  console.log(`  password: ${ADMIN_PASSWORD}`);
  console.log('  open:     /admin');
  console.log('');
  console.log('Demo Lilongwe providers use the same password:');
  console.log(`  ${ADMIN_PASSWORD}`);
  console.log('  e.g. tamara.banda@demo.magobo.mw');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
