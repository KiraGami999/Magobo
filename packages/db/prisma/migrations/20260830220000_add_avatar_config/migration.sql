-- Snapchat-style character parts for the Gobo avatar CV.
ALTER TABLE "UserProfile" ADD COLUMN IF NOT EXISTS "avatarConfig" JSONB;
