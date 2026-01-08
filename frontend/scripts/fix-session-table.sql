-- Add missing token column to session table
-- Better Auth v1.4+ requires this column

ALTER TABLE "session" ADD COLUMN IF NOT EXISTS "token" TEXT;

-- Add index for token lookups
CREATE INDEX IF NOT EXISTS "session_token_idx" ON "session"("token");

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Session table updated with token column!';
END $$;
