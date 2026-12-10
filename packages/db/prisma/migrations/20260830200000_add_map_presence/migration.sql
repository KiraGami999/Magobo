-- Opt-in city-level presence on the Magobo map (never live GPS).
ALTER TABLE "UserProfile" ADD COLUMN IF NOT EXISTS "mapVisible" BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS "UserProfile_mapVisible_locationCity_idx" ON "UserProfile"("mapVisible", "locationCity");
