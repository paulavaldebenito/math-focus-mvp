-- Separate from answer errors: these rows describe observed session patterns only.
CREATE TABLE "SessionObservation" (
  "id" TEXT NOT NULL,
  "sessionId" TEXT NOT NULL,
  "code" TEXT NOT NULL,
  "sourceKey" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SessionObservation_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SessionObservation_code_check" CHECK ("code" IN ('respuesta_rapida', 'abandono', 'solicitud_ayuda_repetida')),
  CONSTRAINT "SessionObservation_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "SessionObservation_sessionId_code_sourceKey_key" ON "SessionObservation"("sessionId", "code", "sourceKey");
CREATE INDEX "SessionObservation_sessionId_createdAt_idx" ON "SessionObservation"("sessionId", "createdAt");