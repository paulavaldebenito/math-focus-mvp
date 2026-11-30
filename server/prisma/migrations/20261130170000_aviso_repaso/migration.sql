-- Recordatorio diario de repaso al celular. Solo agrega.
ALTER TABLE "AdultUser" ADD COLUMN "notifyReview" BOOLEAN NOT NULL DEFAULT false;
