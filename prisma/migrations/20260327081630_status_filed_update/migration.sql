/*
  Warnings:

  - You are about to drop the column `stutus` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "user" DROP COLUMN "stutus",
ADD COLUMN     "status" "UserStatus" NOT NULL DEFAULT 'ACTIVE';
