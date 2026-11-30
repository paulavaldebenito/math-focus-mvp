-- Avisos en el celular con Web Push (specs/032). Solo agrega.
ALTER TABLE "AdultUser" ADD COLUMN "notifyByEmail" BOOLEAN NOT NULL DEFAULT true;

CREATE TABLE "PushSubscription" (
    "id" TEXT NOT NULL,
    "adultUserId" TEXT NOT NULL,
    "endpoint" TEXT NOT NULL,
    "p256dh" TEXT NOT NULL,
    "auth" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PushSubscription_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "PushSubscription_endpoint_key" ON "PushSubscription"("endpoint");
CREATE INDEX "PushSubscription_adultUserId_idx" ON "PushSubscription"("adultUserId");
ALTER TABLE "PushSubscription" ADD CONSTRAINT "PushSubscription_adultUserId_fkey" FOREIGN KEY ("adultUserId") REFERENCES "AdultUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
