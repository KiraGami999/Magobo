-- Gobo identity: avatar-as-CV, expertise, subscriptions, sponsored gobos.
CREATE TYPE "ExpertiseLevel" AS ENUM ('LEARNING', 'LUSO', 'CREDENTIALED', 'UKATSWIRI');
CREATE TYPE "AvatarStyle" AS ENUM ('CHIMANGA', 'NYANJA', 'MOTO', 'NTHAKA', 'MKAKA');
CREATE TYPE "SubscriptionPlan" AS ENUM ('FREE', 'LUSO', 'UKATSWIRI', 'BIZINESI');
CREATE TYPE "SubscriptionStatus" AS ENUM ('ACTIVE', 'CANCELED');

ALTER TABLE "UserProfile"
  ADD COLUMN IF NOT EXISTS "headline" TEXT,
  ADD COLUMN IF NOT EXISTS "expertiseLevel" "ExpertiseLevel" NOT NULL DEFAULT 'LEARNING',
  ADD COLUMN IF NOT EXISTS "educationNote" TEXT,
  ADD COLUMN IF NOT EXISTS "avatarStyle" "AvatarStyle" NOT NULL DEFAULT 'NYANJA',
  ADD COLUMN IF NOT EXISTS "onboardingCompletedAt" TIMESTAMP(3);

CREATE INDEX IF NOT EXISTS "UserProfile_expertiseLevel_idx" ON "UserProfile"("expertiseLevel");

CREATE TABLE IF NOT EXISTS "Subscription" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "plan" "SubscriptionPlan" NOT NULL DEFAULT 'FREE',
  "status" "SubscriptionStatus" NOT NULL DEFAULT 'ACTIVE',
  "currentPeriodEnd" TIMESTAMP(3),
  "billingMocked" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Subscription_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Subscription_userId_key" ON "Subscription"("userId");
CREATE INDEX IF NOT EXISTS "Subscription_plan_status_idx" ON "Subscription"("plan", "status");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Subscription_userId_fkey'
  ) THEN
    ALTER TABLE "Subscription"
      ADD CONSTRAINT "Subscription_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

ALTER TABLE "Gig" ADD COLUMN IF NOT EXISTS "featuredUntil" TIMESTAMP(3);
CREATE INDEX IF NOT EXISTS "Gig_featuredUntil_idx" ON "Gig"("featuredUntil");
