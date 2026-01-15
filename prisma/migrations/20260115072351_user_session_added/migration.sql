/*
  Warnings:

  - You are about to drop the column `colors` on the `user_preferences` table. All the data in the column will be lost.
  - You are about to drop the column `currencies` on the `user_preferences` table. All the data in the column will be lost.
  - You are about to drop the column `foods` on the `user_preferences` table. All the data in the column will be lost.
  - You are about to drop the column `height` on the `user_preferences` table. All the data in the column will be lost.
  - You are about to drop the column `languages` on the `user_preferences` table. All the data in the column will be lost.
  - You are about to drop the column `themes` on the `user_preferences` table. All the data in the column will be lost.
  - You are about to drop the column `timezones` on the `user_preferences` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "user_preferences" DROP COLUMN "colors",
DROP COLUMN "currencies",
DROP COLUMN "foods",
DROP COLUMN "height",
DROP COLUMN "languages",
DROP COLUMN "themes",
DROP COLUMN "timezones";

-- CreateTable
CREATE TABLE "user_sessions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "deviceIp" TEXT,
    "deviceUserAgent" TEXT,
    "deviceBrowser" TEXT,
    "deviceOs" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "user_sessions_userId_idx" ON "user_sessions"("userId");

-- CreateIndex
CREATE INDEX "user_sessions_sessionId_idx" ON "user_sessions"("sessionId");

-- AddForeignKey
ALTER TABLE "user_sessions" ADD CONSTRAINT "user_sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
