# 027 · Juegos de respuesta: globos y laberinto

**Pedido (2026-11-27):** juegos para responder las preguntas, en la línea de Wordwall, para hacer
la práctica más entretenida. Se acordó partir con dos (globos y laberinto) y probarlos antes de
sumar más.

**Estado (2026-11-27):** construidos en la app los cuatro juegos: 🎡 ruleta de historias, 🎈 globos, 🧭
laberinto y 🏔️ escalera. Pasaron una revisión independiente, y las correcciones están aplicadas (ver «Juegos
construidos»). Falta que la familia pueda apagarlos desde su panel.

## Principio: el juego cambia cómo se responde, no la pregunta

El valor de Eureka está en que cada alternativa incorrecta trae su diagnóstico: tipo de error
(`ExerciseOption.errorTypeId`), mensaje propio (`feedback`) y el paso donde se desvía (`wrongStep`).
Un juego que muestre **las mismas alternativas del mismo ejercicio** conserva todo eso sin escribir
contenido nuevo.

- La pregunta la sigue eligiendo el servidor (`next-exercise`), con el mismo motor, nivel, intereses,
  repaso y ubicación (specs/020).
- La respuesta llega por la misma ruta `submitAttempt` con `selectedOptionId`, `responseTimeMs` y
  `hintsUsed`. El servidor decide si es correcta. El cliente nunca sabe de antemano cuál lo es.
- Después de cada respuesta se ve lo mismo que hoy: el mensaje de esa alternativa, el paso a paso con
  «Tú hiciste… / Lo correcto era…», los cambios de nivel, la racha y la estrella bonus.

Lo que no cambia: el banco, el motor adaptativo, las reglas, el panel de familia y el docente, y
**las pausas de respiración y de movimiento**: se ofrecen en los mismos momentos que hoy (antes de
empezar, a mitad de la práctica con «¡Llegaste a la mitad!» y cuando el motor detecta cansancio con
`FATIGUE_SIGNAL`). El juego se interrumpe para la pausa y se retoma después, igual que la práctica con
botones. Un juego nunca reemplaza ni salta una pausa.

## Los dos juegos

Diseño propio de Eureka: la mascota del niño, sus colores y su interés. No se copia el aspecto, los
nombres ni las plantillas de Wordwall ni de otro producto; solo se usan mecánicas genéricas
(reventar, elegir un camino).

### 🎈 Globos

1. Se muestra el enunciado y su ilustración igual que hoy, arriba.
2. Abajo suben despacio 3 o 4 globos, uno por alternativa, con el texto grande adentro.
3. El niño toca uno: el globo revienta con un sonido suave y se envía la respuesta.
4. Los globos **no se escapan**: suben hasta media altura y quedan flotando, balanceándose. No hay
   forma de perder por lento.
5. Al responder se detienen los demás globos y aparece la retroalimentación normal.

### 🧭 Laberinto

1. Enunciado arriba, igual que hoy.
2. Abajo, la mascota del niño está al inicio de un camino que se abre en 3 o 4 senderos. Cada
   sendero termina en un cartel con una alternativa.
3. El niño toca un cartel (o el sendero): la mascota camina hasta ahí (≤ 1 s) y se envía la respuesta.
4. Si acierta, la mascota llega a un premio ligado a su interés (por ejemplo, una pelota o un
   dinosaurio). Si se equivoca, se sienta junto al cartel y la mascota anima, como hoy.

## Reglas para no romper el motor ni la regulación

| Regla | Por qué |
|---|---|
| **Sin cronómetro, sin vidas, sin puntaje por velocidad.** | Eureka busca calma (pausas de respiración, ánimo). Además, el motor interpreta una respuesta en menos de 2.800 ms seguida de error como «no leyó» (`FAST_THEN_WRONG`, `server/src/adaptive/adaptiveEngine.ts`). Un juego apurado llenaría el diagnóstico de errores que no son de matemáticas. |
| **`responseTimeMs` se mide desde que se muestra la pregunta hasta el toque**, igual que hoy. Las animaciones de entrada duran ≤ 800 ms y las alternativas se pueden tocar desde el primer cuadro. | Que el tiempo siga significando lo mismo para el motor y para las estadísticas del panel docente (`FAST_RESPONSE_MS`). |
| **Lo que se toca es la alternativa, no algo que se mueve rápido.** Movimiento lento; áreas de toque de al menos 56 px. | Niños de 1° y 2° con motricidad fina en desarrollo. Que el error sea de matemáticas, no de puntería. |
| **Un toque = una respuesta.** Se bloquea el resto en cuanto se toca (como `disabled` en `option-btn`). | Evitar doble envío. El servidor ya lo protege, pero la interfaz no debe invitar a tocar dos veces. |
| **Pistas, «Escuchar de nuevo» y «Todavía no lo sé» siguen disponibles.** | Mismas ayudas que hoy; el motor las cuenta (`REPEATED_HINTS`). |
| **Con `prefers-reduced-motion` no hay movimiento**: los globos aparecen quietos y la mascota no camina. | Accesibilidad. Ya se respeta en `App.css`. |
| **Lector de pantalla:** cada globo o cartel es un `button` con el texto de la alternativa. | Que funcione igual que los botones de hoy. |

## Cuándo se usa un juego y cuándo no

**Ejercicios elegibles** (el cliente decide con los datos que ya recibe):

- Modo normal de resolver. **No** en las rondas «detecta el error» (`spot_error`) ni «¿en qué paso se
  equivocó?» (`find_step`), que tienen otra mecánica.
- **No** en ejercicios con interacción propia, como fracciones 3D (`visual.kind = fracciones3d`).
- Alternativas cortas: todas de **≤ 14 caracteres**. Hoy el banco activo tiene 2.378 ejercicios con 9.497
  alternativas; la mediana mide 2 caracteres y el 95 % mide ≤ 14. Las 479 más largas (por ejemplo «Luna
  el más largo, Rocky el más corto») no caben en un globo: esos ejercicios se responden con botones.
- No en la evaluación de ubicación (specs/020): ahí importa la precisión, no la entretención.

**Quién elige:**

- El niño elige en el menú de práctica: **«Responder normal»**, «🎈 Globos» o «🧭 Laberinto». Por
  defecto, normal. Se recuerda su última elección en su perfil.
- Si un ejercicio no es elegible, se muestra con botones, sin aviso: el niño no tiene que entender por qué.
- La familia puede apagar los juegos desde su panel (por ejemplo, si el niño se acelera).

## Banco versión juego (hecho el 2026-11-27)

De los 659 problemas base, 566 ya tenían todas sus alternativas de ≤ 14 caracteres en español e inglés.
Los otros 93 se revisaron uno por uno:

- **54 se acortaron** (132 alternativas) en `server/prisma/seed/traducciones/alternativas_juego.json` →
  `ExerciseOption.gameLabel` / `gameLabelEn`. Ejemplos: «No se puede saber» → «No se sabe»,
  «Las 12 en punto» → «12 en punto», «Sumar 25» → «+25», «1/4, un cuarto» → «un cuarto», «4 unidades
  hacia abajo» → «4 abajo». Criterios:
  - mismo significado;
  - mismo tipo de error;
  - formato paralelo entre las alternativas, para que la correcta no se distinga por la forma.
- **39 quedan sin juego** (`sinJuego`, cada uno con su motivo): preguntas de «¿Tiene razón?» con
  justificación, listas ordenadas, situaciones completas o respuestas dobles. En esas el razonamiento
  escrito es lo que se evalúa y acortarlo cambiaría la pregunta. Se responden con botones.
- La versión corta se escribe en el ejercicio base y se copia a sus variantes temáticas con el mismo texto
  (`applyGameLabels.ts`, dentro del seed). Nunca cambia `label`, `isCorrect` ni el tipo de error.
- El servidor la envía solo en la práctica (`next-exercise`), no en la evaluación de ubicación.
  El cliente elige el texto con `gameLabelFor` y decide si hay juego con `isGameEligible`
  (`client/src/lib/answerMode.ts`).
- Resultado: **620 de 659 problemas base (94 %) se pueden jugar**.
- **Revisión pedagógica independiente** (2026-11-27). Se aplicaron 2 correcciones:
  - «No se puede comparar» ya no se acorta a «No se sabe», porque cambiaba la idea. Queda «No se comparan».
  - «Prisma rectangular» → «Paralelepípedo», el término del currículo de 3°, en vez de «Prisma».
- Además, 7 ejercicios pasaron de `sinJuego` a `acortadas`.
- Se descartó una propuesta: «5 y sobran 2» (2° básico) no dice qué es el 5.
- **Pendiente, problema previo del banco** (también con botones): en 3 ejercicios la correcta es la única
  alternativa sin «porque…», así que se delata por la forma:
  - `cmvjiu5z9003faqrhsql5z9n1`
  - `cmvjj4tla002bicrh1mpp42hw`
  - `cmvjj4tup003ficrhtir4xvwj`

  La versión de juego lo evita, pero la versión con botones hay que corregirla en
  `correcciones_alternativas.json`.

## Datos y API

- **Migración (solo agrega):** `Attempt.answerMode String @default("botones")`, con valores
  `botones | globos | laberinto`. `ChildProfile.answerModePreference String?`.
- **`submitAttempt`** acepta `answerMode` (opcional; valor desconocido → 400). Se guarda tal cual: el
  motor **no** lo usa para decidir, solo sirve para medir.
- **`PATCH /api/children/:childId/answer-mode`** (nueva, mismo patrón que `/interests` y
  `/mascot-name` en `server/src/routes/children.ts`) recibe `answerModePreference`. La familia lo apaga
  con el mismo campo (`null` = sin juegos).
- Nada nuevo en `next-exercise`: el cliente ya recibe `mode`, `options` y `visual` para decidir.

## Código (cliente)

- `client/src/components/games/BalloonAnswer.tsx` y `MazeAnswer.tsx`: reciben las `options`, el estado
  de la fase (pregunta o retroalimentación), la alternativa elegida y un `onAnswer(optionId)`. Son
  intercambiables con el bloque `exercise.options.map(…)` de `PracticeScreen.tsx` (línea ~767).
- `client/src/lib/answerMode.ts`: `isGameEligible(exercise)` con las reglas de arriba, función pura con
  pruebas.
- Animación con CSS (transform/opacity), sin librerías nuevas. Sonidos con el WebAudio que ya existe.
- Textos en `i18n.ts` (es/en).

## Pruebas

- `isGameEligible`: largos, modos, `fracciones3d`, 3 y 4 alternativas.
- Cada juego: muestra todas las alternativas, un toque envía `onAnswer` una sola vez, bloquea
  después, marca correcta o incorrecta en la retroalimentación y respeta `prefers-reduced-motion`.
- Integración: `submitAttempt` guarda `answerMode`; el motor da las mismas decisiones con o sin juego.
- e2e: una práctica con globos de principio a fin, con la retroalimentación por alternativa y la
  estrella bonus.
- **Revisión pedagógica independiente** (como en specs/017 y 020) de textos, ritmo y accesibilidad
  antes de publicarlo.

## Cómo sabremos si funciona

Se compara la práctica con juego y sin juego, por niño, con `Attempt.answerMode`:

| Qué | Funciona si… |
|---|---|
| Tiempo de práctica por sesión y sesiones por semana | Sube |
| Proporción de errores conceptuales | **No** sube (si sube, el juego distrae) |
| Respuestas en menos de 2,8 s seguidas de error | **No** suben (si suben, el juego apura) |
| Lo que dicen los niños y las familias | Les gusta y no los altera |

Con pocos niños en el piloto, esto es una señal, no un estudio. No se presentará como resultado
sin datos reales.

## Lugar en el plan

1. Publicar la app (Oracle o AWS) con respaldos. **Bloqueo.**
2. Recuperar la contraseña por correo. **Bloqueo.**
3. Política de privacidad y consentimiento (Ley 21.719), en paralelo con abogado. **Bloqueo para
   usuarios reales.**
4. **Juegos: globos primero, laberinto después.**
5. Cobro, alertas, confirmación de correo y borrar la cuenta.

Si se necesita mostrarlo antes a colegios o a Start-Up Chile, los globos se pueden adelantar: son el
juego más simple (estimado: 2–3 días con pruebas).

## Propuesta: 🏔️ Escalera (concurso por escalones)

Pedido de la usuaria (2026-11-27): un formato de concurso de preguntas por escalones. Se adapta con un
diseño propio: no usa el nombre, la escenografía, la música ni los textos de ningún programa de TV.
Hay una maqueta en la pestaña «Escalera» del prototipo.

- **Toda la práctica es una subida:** las 6 preguntas son 6 escalones de una montaña, y la mascota del
  niño sube uno por cada acierto. Al llegar a la cima, festejo con estrellas.
- **Nunca se baja ni se pierde lo ganado.** Con un error, la mascota se queda en su escalón, se ve la
  retroalimentación normal y se pasa a la siguiente pregunta. Este es el cambio clave frente al
  formato de TV, donde un error lo pierde todo.
- **Suspenso de ≤ 1 s al revelar** (la alternativa elegida titila). El tiempo de respuesta se mide
  hasta el toque, no hasta el fin del suspenso. Sin cronómetro.
- **3 comodines por práctica, uno de cada uno:**
  - **Pista:** el primer paso de `Exercise.solution`, o `procedureNote` si no hay pasos.
  - **Mitad:** saca 2 alternativas incorrectas. Conserva la del error de concepto (E1_OP), si existe,
    para que la respuesta siga informando.
  - **Pregúntale a Rayo:** la mascota hace una pregunta guía.

  Cada comodín suma 1 a `hintsUsed`, así que el motor los cuenta como pistas (`REPEATED_HINTS`,
  `THREE_CORRECT_NO_HELP`). La pregunta guía de Rayo necesita contenido nuevo por ejercicio, así que va
  a `curriculo-semanal` con revisión pedagógica. Mientras no exista, ese comodín no aparece.
- **Pausas:** «¡Llegaste a la mitad!» cae en el escalón 3, y ahí se ofrecen la respiración y el
  movimiento, igual que hoy.
- **Elegibilidad:** las alternativas van en botones anchos, así que caben las largas. Sirve para el
  100 % del banco, salvo las rondas «detecta el error» y «¿en qué paso?», que se muestran con su
  propia mecánica dentro de la subida, y las fracciones 3D.
- **Riesgo a medir:** que «Mitad» se use para adivinar. Se registra en el intento y se revisa
  si sube la proporción de aciertos con comodín.

## Propuesta: 🎡 Ruleta de temas

Pedido de la usuaria (2026-11-27): girar una ruleta para saber qué pregunta toca. Hay una maqueta en la
pestaña «Ruleta» del prototipo.

- **El motor elige primero; la ruleta, el orden.** Al empezar la práctica, el servidor arma los temas
  de hoy con las mismas reglas de siempre: nivel, habilidades del curso, «Tu repaso» y ubicación
  (specs/020). Cada casillero es uno de esos temas, y la ruleta solo decide cuál va ahora. Nunca sortea
  entre todo el banco, porque eso rompería la ruta personalizada.
- **El giro lo hace el servidor.** El cliente pide el giro y el servidor responde el casillero y la
  pregunta, con las mismas reglas de `next-exercise` (sin repetir problema base, rondas «detecta el
  error» cada 3 intentos). Así nadie puede forzar un tema desde el navegador.
- **Cada casillero se usa una vez:** queda marcado con ✓ y el siguiente giro cae en los que quedan.
- **El repaso se muestra como «🔁 Tu repaso»**, nunca con el curso de origen (regla de specs/020).
- **Ningún casillero quita nada:** no hay «pierdes todo» ni «pierdes el turno». Cada acierto da una
  estrella, como hoy. Se evitan los premios al azar con valor (dinero, objetos que se compran).
- **El giro dura ~2,4 s** y no cuenta en `responseTimeMs`, que empieza cuando aparece la pregunta. Con
  `prefers-reduced-motion` la ruleta no gira, solo marca el casillero.
- **Las pausas se mantienen:** la de mitad de práctica aparece después del giro que la alcanza.
- **Se combina con la escalera:** cada escalón empieza con un giro.

## Todo el banco y escenarios por interés (hecho el 2026-11-27)

- **Ejercicios nuevos con versión de juego:**
  - `npm run bank:calidad` avisa los ejercicios con alternativas de más de 14 caracteres que no tienen
    versión corta ni están en `sinJuego`.
  - Marca error si una versión corta pasa de 14 caracteres o deja dos alternativas iguales.
  - Los agentes `curriculo-semanal`, `banco-1-basico` a `banco-6-basico` y `variantes-tematicas` tienen la
    regla en su sección «Versión de juego».
- **El interés viaja con la pregunta:** `next-exercise` envía `theme`, que es el interés de la historia
  o null.
- **Escenarios:** `client/src/lib/gameScenes.ts` define los 10 intereses más un escenario neutro.
  Cada uno tiene colores, el objeto que reemplaza a los globos, el centro de la ruleta, la meta de la
  escalera y sus premios. Solo cambian la apariencia, y no usan equipos, personajes ni marcas reales.
  `sceneFor(theme, intereses)` elige el escenario:
  - el interés de la pregunta;
  - si la pregunta es neutra, el primer interés del niño;
  - si no tiene intereses, el neutro.
- Una prueba del servidor (`interestsCatalog.test.ts`) exige que los escenarios cubran exactamente los
  intereses de `INTEREST_KEYS`.

## 🎡 Ruleta de historias: construida (2026-11-27)

La usuaria eligió la **ruleta de historias**. La práctica sigue siendo de una habilidad, y la ruleta
sortea la historia de la siguiente pregunta entre los intereses del niño.

- **Selector «Normal | 🎡 Ruleta»** en la práctica. Solo aparece si el niño tiene intereses. La elección se
  recuerda en el navegador (`eureka.answerMode.<niño>`).
- **Flujo:**
  1. Con la ruleta activa, cada pregunta empieza con un giro (fase `spin`), también la primera, después
     de la pausa inicial.
  2. El giro pide `next-exercise?theme=<interés|neutro>`, y la ruleta cae en el casillero de la historia
     que **realmente** llegó.
  3. Después aparece la pregunta, con el fondo de su escenario (`gameScenes.ts`). «Sorpresa» usa el
     escenario neutro.
- **Servidor (`next-exercise`):**
  - `theme` solo acepta intereses del niño o `neutro`. Uno ajeno se ignora.
  - Orden de búsqueda: nivel con la historia pedida → nivel con cualquier historia → otros niveles con la
    historia → cualquiera. El nivel nunca se sacrifica por la historia.
  - Las respuestas de las rondas «detecta el error» y «¿en qué paso?» también envían `theme`.
- **`Attempt.answerMode`** (migración `20261127130000_forma_de_responder`, solo agrega; valores en
  `server/src/domain/answerModes.ts`): `ruleta` si la pregunta llegó por un giro, `botones` si no. El motor
  no lo usa.
- **Sin cambios:** las pausas (la de mitad de práctica va antes del giro), el tiempo de respuesta (empieza
  cuando aparece la pregunta, nunca durante el giro), la retroalimentación y el motor.
- **Pruebas:**
  - Unitarias: `StoryWheel.test.tsx`, incluida la protección contra el doble toque, que encontró un error
    real. `gameScenes.test.ts` y `answerMode.test.ts`.
  - Integración: historia pedida, historia ajena ignorada, `answerMode` guardado y forma desconocida
    rechazada.
  - Recorrido real en el navegador contra localhost con una cuenta de prueba, que se borró al terminar.
- **Pendiente:** la elección se guarda en el navegador, no en el perfil (`answerModePreference`), así que
  la familia todavía no puede apagarla desde su panel.

## Juegos construidos: globos, laberinto y escalera (2026-11-27)

- **Selector** «Normal · 🎡 Ruleta · 🎈 Globos · 🏔️ Escalera · 🧭 Laberinto»:
  - aparece antes de responder y en la retroalimentación, y vale para la siguiente pregunta;
  - nunca aparece durante el giro ni después del toque, así una pregunta no cambia de forma a medias;
  - la ruleta solo aparece si el niño tiene intereses;
  - la elección se recuerda en el navegador.
- **Qué juego se ve:** `gameView` en `PracticeScreen.tsx`. Si la pregunta no cabe, se muestra con botones,
  sin aviso.
  - Globos y laberinto exigen `fitsGame`: alternativas de ≤ 14 caracteres y ninguna palabra de más de
    9 letras (12 en el laberinto con 3 alternativas), para no cortar palabras.
  - La escalera sirve para todo, menos las fracciones 3D y las rondas «detecta el error» / «¿en qué paso?».
- **🎈 Globos** (`BalloonAnswer.tsx`):
  - suben en ≤ 0,72 s, se quedan flotando y nunca se escapan;
  - el objeto y el ícono dependen del interés de la pregunta;
  - los colores son claros con texto NAVY (contraste ≥ 4,5:1).
- **🧭 Laberinto** (`MazeAnswer.tsx`):
  - los carteles son botones de ≥ 56 px, con ancho limitado a su columna;
  - la mascota camina en 0,9 s y el tiempo de respuesta es el del toque;
  - si acierta encuentra el premio de su interés; si se equivoca, se sienta.
- **🏔️ Escalera** (`ClimbProgress.tsx`):
  - la mascota sube **con cada pregunta respondida**, y cada acierto deja una estrella en su escalón;
  - la cima es terminar la práctica, nunca acertar todo, y se muestra también en la pantalla final;
  - antes de revelar hay un suspenso de 0,9 s con la mascota «pensando» 💭, pero el tiempo de respuesta es
    el del toque (`tappedAt`);
  - comodín **«✂️ Quitar 2 alternativas»**: uno por práctica, validado en el servidor
    (`Session.lifelineExerciseId`, migración `20261127140000_comodin_escalera`). Se gasta solo si funcionó
    y cuenta como una pista para el motor.
  - Para alejarla del formato de un programa de TV: no tiene letras A–D, ni brillo ámbar, ni «50:50».
- **Doble toque:** guardias síncronas en todos los modos (`tapLockRef`, `answeringRef` y las de cada
  juego). Mientras llega la respuesta, todo queda bloqueado, incluidos la pista y el comodín.
- **Ruleta:** sus temporizadores se cancelan si desaparece, y una ruleta tardía nunca reemplaza la
  pregunta ni salta la pausa (`phaseRef`).
- **Pendiente:** apagarlos desde el panel de familia (`answerModePreference`), y pruebas de interfaz del
  suspenso y del comodín dentro de la pantalla completa. Hoy esos dos están probados en el servidor y en
  el navegador.

## Verificación en todos los cursos y niveles (2026-11-27)

- **Cobertura por curso y nivel.** Porcentaje del banco activo que cabe en globos y laberinto, en español:

  | | Nivel 1 | Nivel 2 | Nivel 3 |
  |---|---|---|---|
  | 1° | 98 % | 96 % | 97 % |
  | 2° | 98 % | 95 % | 97 % |
  | 3° | 96 % | 95 % | 94 % |
  | 4° | 100 % | 93 % | **89 %** |
  | 5° | 100 % | 96 % | 95 % |
  | 6° | 99 % | 99 % | 99 % |

  En inglés es igual o más. La escalera y la ruleta sirven para todo el banco.
- **Medición de todo el banco en el navegador** (`scratchpad/juego/pw/medir.mjs`). Cada alternativa que
  puede salir en un globo o un cartel se armó con el CSS real: 9.190 casos (globos y laberinto, en español
  e inglés). Se midió si el texto se corta, si se sale del área y si se tapa con otro.
  - La primera medición, con 4 alternativas en fila, encontró 300 a 450 casos con problemas por juego e
    idioma a 360 px. Con 60 px por globo no cabían palabras como «Amarillas», «triángulo» o «cylinder».
  - **Arreglo:** los juegos usan **2 columnas** (`gamePosition`: 2 × 2; con 3 alternativas, la tercera va
    al centro abajo).
    - Los carteles del laberinto tienen `width: max-content`: en la columna derecha el navegador los
      achicaba a 57 px.
    - A la fila de arriba se llega por el borde exterior.
  - **Resultado: 0 problemas en los 9.190 casos a 320, 360 y 768 px.**
- **Práctica completa por curso (1° a 6°) a 360 px**, cambiando de juego en cada pregunta: 0 errores de
  página, 0 textos cortados, 0 objetos tapados o fuera de su área.
- **Arreglo general:** `.screen { overflow-x: clip }`. El destello del acierto (`option-burst`, escala 1,6)
  abría un scroll lateral pasajero, también en el modo Normal.
- **Comportamiento esperado:** la 4ª pregunta de cada práctica suele ser una ronda «detecta el error» (una
  de cada 3 intentos), y esa ronda conserva su mecánica también con la ruleta.

**Decisión tomada para la ruleta de temas:** hoy una práctica es de **una habilidad**, la que el niño
toca en el mapa (`Session.mathSkillId`). Con una sola habilidad no hay «temas de hoy» para sortear.
Hay dos caminos:
- **Práctica mixta:** una sesión nueva sin habilidad fija, con los temas que arma el motor.
- **Ruleta de historias:** dentro de la habilidad elegida, la ruleta sortea el interés de la siguiente
  pregunta (fútbol, dinosaurios…) entre los intereses del niño.

## Fuera de esta versión

- Juegos que necesitan contenido nuevo: memorice o unir parejas.
- «Ordenar los pasos» con `Exercise.solution`: es viable sin contenido nuevo, pero es otra mecánica
  y otra habilidad. Va en otro spec.
- Cronómetro opcional o modo desafío.
- Juegos en la evaluación de ubicación.
