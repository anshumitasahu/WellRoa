/*
  Warnings:

  - You are about to drop the column `dateOfBirth` on the `User` table. All the data in the column will be lost.
  - Added the required column `gender` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `HealthProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `OngoingMedicine` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Vaccine` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Vaccine` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `VaccineDose` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "HealthProfile" ADD COLUMN     "bloodGroup" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "createdBy" TEXT NOT NULL DEFAULT 'System',
ADD COLUMN     "gender" TEXT NOT NULL,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "symptoms" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updatedBy" TEXT NOT NULL DEFAULT 'System';

-- AlterTable
ALTER TABLE "OngoingMedicine" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "createdBy" TEXT NOT NULL DEFAULT 'System',
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updatedBy" TEXT NOT NULL DEFAULT 'System';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "dateOfBirth";

-- AlterTable
ALTER TABLE "Vaccine" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "createdBy" TEXT NOT NULL DEFAULT 'System',
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updatedBy" TEXT NOT NULL DEFAULT 'System',
ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "VaccineDose" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "createdBy" TEXT NOT NULL DEFAULT 'System',
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "updatedBy" TEXT NOT NULL DEFAULT 'System';

-- CreateTable
CREATE TABLE "Appointments" (
    "id" TEXT NOT NULL,
    "healthProfileId" TEXT NOT NULL,
    "appointmentPlace" TEXT NOT NULL,
    "doctorName" TEXT,
    "date" TIMESTAMP(3) NOT NULL,
    "time" TIMESTAMP(3) NOT NULL,
    "followUp" TEXT,
    "reason" TEXT NOT NULL,
    "doctorSuggestion" TEXT,
    "checkUps" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT NOT NULL DEFAULT 'System',
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT NOT NULL DEFAULT 'System',
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Appointments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Vaccine" ADD CONSTRAINT "Vaccine_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointments" ADD CONSTRAINT "Appointments_healthProfileId_fkey" FOREIGN KEY ("healthProfileId") REFERENCES "HealthProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
