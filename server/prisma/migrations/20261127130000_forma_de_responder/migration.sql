-- Cómo respondió el niño cada intento (specs/027). Solo agrega.
ALTER TABLE "Attempt" ADD COLUMN "answerMode" TEXT NOT NULL DEFAULT 'botones';
