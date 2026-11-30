-- Avisos por correo a la familia (specs/031). Solo agrega.
ALTER TABLE "AdultUser" ADD COLUMN "notifyDailyProgress" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "AdultUser" ADD COLUMN "notifyInactivity" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "AdultUser" ADD COLUMN "notificationToken" TEXT;
CREATE UNIQUE INDEX "AdultUser_notificationToken_key" ON "AdultUser"("notificationToken");

CREATE TABLE "NotificationLog" (
    "id" TEXT NOT NULL,
    "adultUserId" TEXT NOT NULL,
    "childProfileId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "dayKey" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'enviando',
    "provider" TEXT NOT NULL,
    "error" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "NotificationLog_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "NotificationLog_childProfileId_kind_dayKey_key" ON "NotificationLog"("childProfileId", "kind", "dayKey");
CREATE INDEX "NotificationLog_adultUserId_idx" ON "NotificationLog"("adultUserId");
ALTER TABLE "NotificationLog" ADD CONSTRAINT "NotificationLog_adultUserId_fkey" FOREIGN KEY ("adultUserId") REFERENCES "AdultUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "NotificationLog" ADD CONSTRAINT "NotificationLog_childProfileId_fkey" FOREIGN KEY ("childProfileId") REFERENCES "ChildProfile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
