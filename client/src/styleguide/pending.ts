import type { PendingComponent } from "./types.js";

/**
 * INVENTARIO DE COMPONENTES.
 *
 * Componentes de client/src/components que existen y se usan, pero no tienen una entrada completa
 * en catalog.tsx (uso, props y ejemplos). Es un estado normal, no una deuda: casi todos son de una
 * sola pantalla y se documentan a fondo recién cuando alguien los reutiliza. Están aquí para que
 * nadie cree otro igual:
 *
 *   - Si necesitas uno de estos, úsalo y pásalo a catalog.tsx como entrada completa (✅ o ⚠️),
 *     borrándolo de esta lista en el mismo cambio.
 *   - Si creas un componente nuevo en client/src/components, regístralo en catalog.tsx o, como
 *     mínimo, aquí con una línea. Si no, `npm test` falla (catalog.test.tsx).
 *
 * Un elemento por archivo, ordenados por ruta. `summary`: qué hace y dónde se usa, en una línea.
 */
export const PENDING: PendingComponent[] = [
  { name: "AdventurePanel", source: "components/AdventurePanel.tsx", summary: "Aventura personal del niño en una sola lectura: misión, rango, regalos e insignias." },
  { name: "BaseTenBlocks", source: "components/BaseTenBlocks.tsx", summary: "Un número descompuesto en columnas de valor posicional (M/C/D/U) con su suma desarrollada; lo usan los dibujos de aprendizaje." },
  { name: "BaseTenPiece", source: "components/BaseTenPiece.tsx", summary: "Pieza de bloques base diez con la cantidad exacta: cubo, barra de diez, placa de cien o cubo de mil." },
  { name: "BreathingPause", source: "components/BreathingPause.tsx", summary: "Pausa de respiración guiada con la mascota, en la práctica y el diagnóstico; no repite la pausa de la sesión." },
  { name: "BrickCompanionAvatar", source: "components/BrickCompanionAvatar.tsx", summary: "Foto de la mascota recortada en círculo; nunca reacciona con enojo ante un error, solo neutra o alentadora." },
  { name: "ChampionBoard", source: "components/ChampionBoard.tsx", summary: "Puntaje al final de la práctica y tabla de campeones propia del niño (sus 5 mejores, sin comparar con otros)." },
  { name: "ClassroomLink", source: "components/ClassroomLink.tsx", summary: "Vincula al niño con su curso mediante un código, con el consentimiento de la familia (specs/014)." },
  { name: "CompanionGift", source: "components/CompanionGift.tsx", summary: "Regalo propio de cada especie de mascota; lo comparten el hábitat, las metas y las recompensas." },
  { name: "Confetti", source: "components/Confetti.tsx", summary: "Confeti al terminar la sesión; respeta prefers-reduced-motion." },
  { name: "ConsentLock", source: "components/ConsentLock.tsx", summary: "En el panel familiar, reemplaza los controles de consentimiento por un botón que pide el PIN si el espacio familia está bloqueado." },
  { name: "EmojiModel", source: "components/EmojiModel.tsx", summary: "Un número como bloques de emojis (💯 centenas, 🔟 decenas y unidades) con el número escrito debajo." },
  { name: "EmojiPictograph", source: "components/EmojiPictograph.tsx", summary: "Pictograma con escala explícita: una fila por categoría con dibujos enteros o medios y su nombre al lado." },
  { name: "EngineDecisions", source: "components/EngineDecisions.tsx", summary: "Panel que explica en lenguaje simple las decisiones del motor adaptativo y su motivo registrado." },
  { name: "ExerciseIllustration", source: "components/ExerciseIllustration.tsx", summary: "Elige el único apoyo visual del enunciado (pictograma, imagen del banco, gráfico o dibujo de emojis), sin duplicar cantidades." },
  { name: "ExerciseImage", source: "components/ExerciseImage.tsx", summary: "Ilustración SVG del banco de imágenes en el idioma elegido, sin saltos al cargar y ampliable a pantalla completa." },
  { name: "ExerciseQuestion", source: "components/ExerciseQuestion.tsx", summary: "Enunciado con su ilustración, en el mismo orden en todas las pantallas de pregunta: pregunta, dibujo, respuestas." },
  { name: "ExerciseVisual", source: "components/ExerciseVisual.tsx", summary: "Representación concreta con emojis (grupos que se juntan o de los que se quita), decorativa: el texto es el enunciado." },
  { name: "ExpeditionTrail", source: "components/ExpeditionTrail.tsx", summary: "Diagnóstico como expedición (specs/029): cada respuesta es un paso de la mascota hacia una meta, sin mostrar si estuvo bien o mal." },
  { name: "FamilyAccessControl", source: "components/FamilyAccessControl.tsx", summary: "Sección «Acceso para adultos» del panel familiar: botón para desbloquear con el PIN, que protege pagos y autorizaciones." },
  { name: "FamilyEmailPanel", source: "components/FamilyEmailPanel.tsx", summary: "Configuración de avisos a la familia (avance del día, recordatorio de inactividad) por celular, correo o ambos." },
  { name: "FamilyInsights", source: "components/FamilyInsights.tsx", summary: "Paneles del espacio familia: ánimo y aciertos, cómo se ha sentido al practicar, juegos en casa y temas (WellbeingPanel, FeelingsPanel, HomeGamesPanel, TopicsPanel)." },
  { name: "FamilyWeek", source: "components/FamilyWeek.tsx", summary: "Paneles del espacio familia: resumen de la semana, preguntas sociales y aviso del plan (WeekPanel, SocialPanel, PlanTeaser)." },
  { name: "FeedbackSolution", source: "components/FeedbackSolution.tsx", summary: "Elige qué desarrollo paso a paso mostrar tras responder (revisado, del banco o aritmético) y lo muestra con WorkedSolution." },
  { name: "FractionNumber", source: "components/FractionNumber.tsx", summary: "Fracción en formato vertical (número, raya, número); la barra inclinada queda solo para el texto leído en voz alta." },
  { name: "FractionSumDrawing", source: "components/FractionSumDrawing.tsx", summary: "Dibujo de una suma de fracciones con barras de partes iguales del banco." },
  { name: "Fractions3D", source: "components/Fractions3D.tsx", summary: "Material concreto 3D de fracciones (specs/026): piezas que se arrastran sobre un entero para comparar; cae a 2D sin WebGL." },
  { name: "Fractions3DScene", source: "components/Fractions3DScene.tsx", summary: "Escena three.js de Fractions3D, cargada aparte para no pesar en el resto de la app; solo dibuja y avisa." },
  { name: "IllustratedObject", source: "components/IllustratedObject.tsx", summary: "Reemplaza un emoji de objeto por su dibujo a mano equivalente (manzana, galleta, lápiz…); no decide cantidades." },
  { name: "JumpsTrack", source: "components/JumpsTrack.tsx", summary: "Saltos en la recta numérica (specs/038): cada salto es un arco con su tamaño y lo preguntado se dibuja con «?»." },
  { name: "LearningDrawing", source: "components/LearningDrawing.tsx", summary: "Apoyos de enseñanza propios del banco que reutilizan dibujos existentes (bloques, fracciones), sin inventar imágenes." },
  { name: "MascotMoment", source: "components/MascotMoment.tsx", summary: "Momento festivo y grande de la mascota en rachas de 3 aciertos; decorativo y se cierra solo." },
  { name: "MoodCheckIn", source: "components/MoodCheckIn.tsx", summary: "Pregunta breve y opcional al empezar la práctica: ánimo y cómo se siente con las matemáticas (5 caritas)." },
  { name: "MovementPause", source: "components/MovementPause.tsx", summary: "Pausa de movimiento en la práctica, con movimientos simples y sin repetir el de la sesión." },
  { name: "MulDivModel", source: "components/MulDivModel.tsx", summary: "Dibujos para multiplicar y dividir que calzan con la historia revisada del enunciado (precios, grupos, cinta, reparto)." },
  { name: "MvpLearningAid", source: "components/MvpLearningAid.tsx", summary: "Apoyo visual revisado de fracciones del MVP: un conjunto de objetos en grupos o una recta numérica con el punto marcado." },
  { name: "PauseEffectPanel", source: "components/PauseEffectPanel.tsx", summary: "Para la familia: si las pausas ayudan, con aciertos antes y después de cada pausa." },
  { name: "PauseFrame", source: "components/PauseFrame.tsx", summary: "Marco común de las pausas (tarjeta, etiqueta, contador y barra de tiempo); exporta también TapCounter, BreathPacer y MoveCounter." },
  { name: "PlacementPanel", source: "components/PlacementPanel.tsx", summary: "Ubicación y repaso en el espacio familia (specs/020): qué practica el niño y de qué curso es cada base." },
  { name: "PlanPanel", source: "components/PlanPanel.tsx", summary: "Presentación del plan Familia y su cobro; precios y autorización vienen del servicio de facturación." },
  { name: "ReviewedBarChart", source: "components/ReviewedBarChart.tsx", summary: "Gráfico de barras revisado de un ejercicio, con eje, grilla, valores y etiquetas, y texto alternativo por idioma." },
  { name: "ReviewedClock", source: "components/ReviewedClock.tsx", summary: "Reloj digital revisado de un ejercicio, con la hora en pantalla y su texto alternativo." },
  { name: "ReviewedFractionParts", source: "components/ReviewedFractionParts.tsx", summary: "Figuras revisadas de fracciones (círculos o barras en partes iguales) con su etiqueta." },
  { name: "ReviewedGroupedBarChart", source: "components/ReviewedGroupedBarChart.tsx", summary: "Gráfico de barras agrupadas revisado, con leyenda por serie." },
  { name: "ReviewedPieChart", source: "components/ReviewedPieChart.tsx", summary: "Gráfico circular revisado de un ejercicio, con leyenda." },
  { name: "SceneHabitat", source: "components/SceneHabitat.tsx", summary: "Hábitat de la mascota con los regalos acumulados." },
  { name: "SessionReflection", source: "components/SessionReflection.tsx", summary: "Cierre de la práctica (specs/013): «¿Qué sentiste hoy?» con 6 emociones y una pregunta lúdica, ambas opcionales." },
  { name: "SessionRewards", source: "components/SessionRewards.tsx", summary: "Celebra solo los hitos nuevos que confirma el resumen al terminar la práctica." },
  { name: "SocialCheckIn", source: "components/SocialCheckIn.tsx", summary: "Pregunta social semanal al terminar una práctica (specs/018), solo si la familia la autorizó; con caritas y opcional." },
  { name: "SumPairDrawing", source: "components/SumPairDrawing.tsx", summary: "Dos grupos contables de una suma revisada, sin el total ni si es correcta; lo usa AnswerOption." },
  { name: "WorkedSolution", source: "components/WorkedSolution.tsx", summary: "Desarrollo paso a paso (specs/015) que marca el paso donde se desvió la respuesta del niño; exporta también PartsFigure." },
  { name: "ClimbProgress", source: "components/games/ClimbProgress.tsx", summary: "Escalera (specs/027): la mascota sube un escalón por pregunta y cada acierto deja una estrella; nunca baja." },
  { name: "StoryWheel", source: "components/games/StoryWheel.tsx", summary: "Ruleta que elige la historia de la próxima pregunta entre los intereses del niño y «Sorpresa»." },
  { name: "DirectorDashboard", source: "components/school/DirectorDashboard.tsx", summary: "Panel directivo (specs/014), siempre agregado y sin nombres: dominio por eje, evolución, cursos, bienestar y alertas." },
  { name: "StudentFile", source: "components/school/StudentFile.tsx", summary: "Ficha de un estudiante para la docente (specs/014): dominio por OA, errores típicos, participación y notas privadas." },
  { name: "TeacherDashboard", source: "components/school/TeacherDashboard.tsx", summary: "Panel de la docente para un curso (specs/014): mapa de calor OA × estudiante, errores, grupos de refuerzo y clima." },
];
