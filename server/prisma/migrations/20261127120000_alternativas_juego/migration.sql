-- Versión corta de las alternativas para los juegos de respuesta (specs/027). Solo agrega.
ALTER TABLE "ExerciseOption" ADD COLUMN "gameLabel" TEXT;
ALTER TABLE "ExerciseOption" ADD COLUMN "gameLabelEn" TEXT;
