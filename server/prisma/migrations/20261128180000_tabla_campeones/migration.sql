-- Tabla de campeones de cada niño (specs/035). Solo agrega.
CREATE TABLE "ScoreRecord" (
    "id" TEXT NOT NULL,
    "childProfileId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "points" INTEGER NOT NULL,
    "name" VARCHAR(12),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ScoreRecord_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ScoreRecord_sessionId_key" ON "ScoreRecord"("sessionId");
CREATE INDEX "ScoreRecord_childProfileId_points_idx" ON "ScoreRecord"("childProfileId", "points");
ALTER TABLE "ScoreRecord" ADD CONSTRAINT "ScoreRecord_childProfileId_fkey" FOREIGN KEY ("childProfileId") REFERENCES "ChildProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "ScoreRecord" ADD CONSTRAINT "ScoreRecord_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;
