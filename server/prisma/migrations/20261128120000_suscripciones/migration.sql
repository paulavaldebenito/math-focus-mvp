-- Cobro del plan Familia (specs/033). Solo agrega; las familias existentes conservan su plan.
ALTER TABLE "AdultUser" ALTER COLUMN "plan" SET DEFAULT 'gratis';

CREATE TABLE "Subscription" (
    "id" TEXT NOT NULL,
    "adultUserId" TEXT NOT NULL,
    "cycle" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pendiente',
    "provider" TEXT NOT NULL,
    "providerRef" TEXT,
    "amountClp" INTEGER NOT NULL,
    "promoCode" TEXT,
    "currentPeriodEnd" TIMESTAMP(3),
    "cancelledAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Subscription_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Subscription_providerRef_key" ON "Subscription"("providerRef");
CREATE UNIQUE INDEX "Subscription_adultUserId_promoCode_key" ON "Subscription"("adultUserId", "promoCode");
CREATE INDEX "Subscription_adultUserId_idx" ON "Subscription"("adultUserId");
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_adultUserId_fkey" FOREIGN KEY ("adultUserId") REFERENCES "AdultUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE "PromoCode" (
    "code" TEXT NOT NULL,
    "freeDays" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "expiresAt" TIMESTAMP(3),
    "maxRedemptions" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PromoCode_pkey" PRIMARY KEY ("code")
);

-- Código pedido por la dueña del producto (2026-11-28): un mes gratis.
INSERT INTO "PromoCode" ("code", "freeDays") VALUES ('aprendeconeureka', 30) ON CONFLICT DO NOTHING;
