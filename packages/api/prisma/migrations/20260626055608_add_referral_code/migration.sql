-- CreateEnum (idempotent)
DO $$ BEGIN CREATE TYPE "JobUrgency" AS ENUM ('low', 'normal', 'urgent'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE "ContactRequestStatus" AS ENUM ('pending', 'accepted', 'declined'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE "InsuranceStatus" AS ENUM ('pending', 'verified', 'expired', 'rejected'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE "ReferralStatus" AS ENUM ('pending', 'converted', 'rewarded'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- DropIndex (idempotent)
DROP INDEX IF EXISTS "Availability_workerId_dayOfWeek_key";
ALTER TABLE "Availability" DROP CONSTRAINT IF EXISTS "Availability_workerId_dayOfWeek_startTime_endTime_key";
DROP INDEX IF EXISTS "ProfileView_workerId_idx";
DROP INDEX IF EXISTS "PushSubscription_userId_endpoint_key";
DROP INDEX IF EXISTS "User_deletedAt_idx";
DROP INDEX IF EXISTS "Worker_deletedAt_idx";
DROP INDEX IF EXISTS "worker_search_vector_idx";

-- AlterTable Availability
ALTER TABLE "Availability" DROP COLUMN IF EXISTS "isRecurring";
ALTER TABLE "Availability" DROP COLUMN IF EXISTS "timezone";

-- AlterTable Bookmark
ALTER TABLE "Bookmark" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable ContactRequest
ALTER TABLE "ContactRequest" ADD COLUMN IF NOT EXISTS "respondedAt" TIMESTAMP(3);
ALTER TABLE "ContactRequest" DROP COLUMN IF EXISTS "status";
ALTER TABLE "ContactRequest" ADD COLUMN "status" "ContactRequestStatus" NOT NULL DEFAULT 'pending';

-- AlterTable Job
ALTER TABLE "Job" ADD COLUMN IF NOT EXISTS "escrowAmount" DOUBLE PRECISION;
ALTER TABLE "Job" ADD COLUMN IF NOT EXISTS "escrowTxId" TEXT;
ALTER TABLE "Job" ADD COLUMN IF NOT EXISTS "renewedAt" TIMESTAMP(3);
ALTER TABLE "Job" ADD COLUMN IF NOT EXISTS "skills" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Job" ADD COLUMN IF NOT EXISTS "urgency" "JobUrgency" NOT NULL DEFAULT 'normal';

-- AlterTable JobApplication
ALTER TABLE "JobApplication" ADD COLUMN IF NOT EXISTS "proposedRate" DOUBLE PRECISION;

-- AlterTable PushSubscription
ALTER TABLE "PushSubscription" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable Review
ALTER TABLE "Review" ADD COLUMN IF NOT EXISTS "body" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Review" ADD COLUMN IF NOT EXISTS "userId" TEXT;

-- AlterTable User
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "referralCode" TEXT;

-- AlterTable Worker
ALTER TABLE "Worker" DROP COLUMN IF EXISTS "latitude";
ALTER TABLE "Worker" DROP COLUMN IF EXISTS "longitude";

-- AlterTable WorkerAnalytics
ALTER TABLE "WorkerAnalytics" ADD COLUMN IF NOT EXISTS "avgRating" DOUBLE PRECISION NOT NULL DEFAULT 0;
ALTER TABLE "WorkerAnalytics" ADD COLUMN IF NOT EXISTS "contactCount" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "WorkerAnalytics" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "WorkerAnalytics" ADD COLUMN IF NOT EXISTS "responseRate" DOUBLE PRECISION NOT NULL DEFAULT 0;
ALTER TABLE "WorkerAnalytics" ADD COLUMN IF NOT EXISTS "reviewCount" INTEGER NOT NULL DEFAULT 0;

-- CreateTable (idempotent)
CREATE TABLE IF NOT EXISTS "InsuranceDocument" (
    "id" TEXT NOT NULL,
    "workerId" TEXT NOT NULL,
    "documentUrl" TEXT NOT NULL,
    "provider" TEXT,
    "policyNumber" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "status" "InsuranceStatus" NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "InsuranceDocument_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Referral" (
    "id" TEXT NOT NULL,
    "referrerId" TEXT NOT NULL,
    "refereeId" TEXT,
    "code" TEXT NOT NULL,
    "status" "ReferralStatus" NOT NULL DEFAULT 'pending',
    "rewardGiven" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "convertedAt" TIMESTAMP(3),
    CONSTRAINT "Referral_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "JobMessage" (
    "id" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "recipientId" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "readAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "JobMessage_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "SearchAnalytics" (
    "id" TEXT NOT NULL,
    "query" TEXT NOT NULL,
    "resultsCount" INTEGER NOT NULL DEFAULT 0,
    "hasFilters" BOOLEAN NOT NULL DEFAULT false,
    "ipAddress" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SearchAnalytics_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "NotificationPreferences" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "newWorkerNearby" BOOLEAN NOT NULL DEFAULT true,
    "statusChange" BOOLEAN NOT NULL DEFAULT true,
    "reviewReply" BOOLEAN NOT NULL DEFAULT true,
    "announcements" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "NotificationPreferences_pkey" PRIMARY KEY ("id")
);

-- CreateIndex (idempotent)
CREATE INDEX IF NOT EXISTS "InsuranceDocument_workerId_idx" ON "InsuranceDocument"("workerId");
CREATE INDEX IF NOT EXISTS "InsuranceDocument_expiresAt_idx" ON "InsuranceDocument"("expiresAt");
CREATE UNIQUE INDEX IF NOT EXISTS "Referral_refereeId_key" ON "Referral"("refereeId");
CREATE UNIQUE INDEX IF NOT EXISTS "Referral_code_key" ON "Referral"("code");
CREATE INDEX IF NOT EXISTS "Referral_referrerId_idx" ON "Referral"("referrerId");
CREATE INDEX IF NOT EXISTS "Referral_code_idx" ON "Referral"("code");
CREATE INDEX IF NOT EXISTS "JobMessage_jobId_idx" ON "JobMessage"("jobId");
CREATE INDEX IF NOT EXISTS "JobMessage_senderId_idx" ON "JobMessage"("senderId");
CREATE INDEX IF NOT EXISTS "JobMessage_recipientId_idx" ON "JobMessage"("recipientId");
CREATE INDEX IF NOT EXISTS "SearchAnalytics_query_idx" ON "SearchAnalytics"("query");
CREATE INDEX IF NOT EXISTS "SearchAnalytics_createdAt_idx" ON "SearchAnalytics"("createdAt");
CREATE UNIQUE INDEX IF NOT EXISTS "NotificationPreferences_userId_key" ON "NotificationPreferences"("userId");
CREATE INDEX IF NOT EXISTS "ContactRequest_workerId_idx" ON "ContactRequest"("workerId");
CREATE INDEX IF NOT EXISTS "Job_status_idx" ON "Job"("status");
CREATE INDEX IF NOT EXISTS "Job_categoryId_idx" ON "Job"("categoryId");
CREATE INDEX IF NOT EXISTS "Job_postedById_idx" ON "Job"("postedById");
CREATE INDEX IF NOT EXISTS "Job_expiresAt_idx" ON "Job"("expiresAt");
CREATE INDEX IF NOT EXISTS "JobApplication_jobId_idx" ON "JobApplication"("jobId");
CREATE INDEX IF NOT EXISTS "JobApplication_workerId_idx" ON "JobApplication"("workerId");
CREATE INDEX IF NOT EXISTS "ProfileView_workerId_ip_viewedAt_idx" ON "ProfileView"("workerId", "ip", "viewedAt");
CREATE UNIQUE INDEX IF NOT EXISTS "Review_userId_workerId_key" ON "Review"("userId", "workerId");
CREATE UNIQUE INDEX IF NOT EXISTS "User_referralCode_key" ON "User"("referralCode");

-- AddForeignKey (idempotent)
ALTER TABLE "Review" DROP CONSTRAINT IF EXISTS "Review_userId_fkey";
ALTER TABLE "Review" ADD CONSTRAINT "Review_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "InsuranceDocument" DROP CONSTRAINT IF EXISTS "InsuranceDocument_workerId_fkey";
ALTER TABLE "InsuranceDocument" ADD CONSTRAINT "InsuranceDocument_workerId_fkey" FOREIGN KEY ("workerId") REFERENCES "Worker"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Referral" DROP CONSTRAINT IF EXISTS "Referral_referrerId_fkey";
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_referrerId_fkey" FOREIGN KEY ("referrerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Referral" DROP CONSTRAINT IF EXISTS "Referral_refereeId_fkey";
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_refereeId_fkey" FOREIGN KEY ("refereeId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "JobMessage" DROP CONSTRAINT IF EXISTS "JobMessage_jobId_fkey";
ALTER TABLE "JobMessage" ADD CONSTRAINT "JobMessage_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "JobMessage" DROP CONSTRAINT IF EXISTS "JobMessage_senderId_fkey";
ALTER TABLE "JobMessage" ADD CONSTRAINT "JobMessage_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "JobMessage" DROP CONSTRAINT IF EXISTS "JobMessage_recipientId_fkey";
ALTER TABLE "JobMessage" ADD CONSTRAINT "JobMessage_recipientId_fkey" FOREIGN KEY ("recipientId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "NotificationPreferences" DROP CONSTRAINT IF EXISTS "NotificationPreferences_userId_fkey";
ALTER TABLE "NotificationPreferences" ADD CONSTRAINT "NotificationPreferences_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
