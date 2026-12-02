/**
 * Biblioteca curada específicamente para niños con TDAH/dificultades
 * atencionales: microintervenciones breves y concretas, no sesiones largas
 * de relajación. Reemplaza la lista anterior por los "imprescindibles"
 * priorizados explícitamente por el usuario del proyecto.
 */
export interface BreathingExercise {
  key: string;
  icon: string;
  visual: "star" | "swap" | "circle" | "hand" | "wave" | "companion" | "cue";
  /** Segundos por fase (inhalar/sostener/exhalar…), suman 20-30s (los guiados por pasos, hasta ~1 min). */
  phases: number[];
  emojiPair?: [string, string];
  /** Guiado paso a paso (specs/039): un ícono por fase; se muestra la indicación de esa fase, una a la vez
   * (labels[i] va con phases[i]). Sin esto, las indicaciones se muestran todas juntas. */
  stepIcons?: string[];
  es: { title: string; labels: string[] };
  en: { title: string; labels: string[] };
}

export const BREATHING_EXERCISES: BreathingExercise[] = [
  {
    key: "flor-vela",
    icon: "🌸",
    visual: "swap",
    phases: [15, 15],
    emojiPair: ["🌸", "🕯️"],
    es: { title: "Huele la flor, sopla la vela", labels: ["huele la flor 🌸", "sopla la vela 🕯️"] },
    en: { title: "Smell the flower, blow the candle", labels: ["smell the flower 🌸", "blow the candle 🕯️"] },
  },
  {
    key: "estrella",
    icon: "⭐",
    visual: "star",
    phases: [6, 6, 6, 6, 6],
    es: { title: "Respiración de la estrella", labels: ["sigue cada punta mientras respiras"] },
    en: { title: "Star breathing", labels: ["follow each point as you breathe"] },
  },
  {
    key: "mano-respira",
    icon: "🖐️",
    visual: "hand",
    phases: [30],
    es: { title: "La mano que respira", labels: ["recorre cada dedo: sube inhalando, baja exhalando"] },
    en: { title: "The breathing hand", labels: ["trace each finger: up to breathe in, down to breathe out"] },
  },
  {
    key: "globo",
    icon: "🎈",
    visual: "circle",
    phases: [8, 4, 18],
    es: { title: "Respiración de globo", labels: ["inhala inflando la panza", "aguanta un poquito", "bota el aire lento"] },
    en: { title: "Balloon breathing", labels: ["breathe in, filling your tummy", "hold a little", "let the air out slowly"] },
  },
  // Abeja guiada paso a paso (specs/039): 3 veces, con una respiración normal entre cada una.
  {
    key: "abeja",
    icon: "🐝",
    visual: "cue",
    phases: [4, 6, 4, 4, 6, 4, 4, 6],
    stepIcons: ["🌬️", "🐝", "😌", "🌬️", "🐝", "😌", "🌬️", "🐝"],
    es: {
      title: "La abeja",
      labels: [
        "Toma aire suavemente",
        "Suelta el aire haciendo un «mmm» bajito",
        "Respira normal",
        "Toma aire suavemente",
        "Suelta el aire haciendo «mmm» bajito",
        "Respira normal",
        "Una vez más: toma aire suavemente",
        "Y suéltalo con un «mmm» bajito",
      ],
    },
    en: {
      title: "The bee",
      labels: [
        "Breathe in gently",
        "Let the air out with a soft “mmm”",
        "Breathe normally",
        "Breathe in gently",
        "Let the air out with a soft “mmm”",
        "Breathe normally",
        "One more time: breathe in gently",
        "And let it out with a soft “mmm”",
      ],
    },
  },
  // Nivel 1 · Iniciación (pedido de Paula, dic 2026): estímulos externos y sentidos básicos, 1 a 3 minutos.
  {
    key: "cinco-sentidos",
    icon: "🖐️",
    visual: "cue",
    phases: [15, 15, 15, 15, 15],
    stepIcons: ["👀", "✋", "👂", "👃", "👅"],
    es: {
      title: "Los 5 sentidos",
      labels: [
        "Mira a tu alrededor: busca 5 cosas que ves",
        "Toca 4 cosas cerca de ti",
        "Escucha: encuentra 3 sonidos",
        "Huele: ¿notas 2 olores?",
        "Saborea: ¿qué sabor tienes en la boca?",
      ],
    },
    en: {
      title: "The 5 senses",
      labels: [
        "Look around: find 5 things you can see",
        "Touch 4 things near you",
        "Listen: find 3 sounds",
        "Smell: can you notice 2 smells?",
        "Taste: what taste is in your mouth?",
      ],
    },
  },
  {
    key: "fruta-consciente",
    icon: "🍎",
    visual: "cue",
    phases: [15, 15, 15, 15, 20],
    stepIcons: ["👀", "✋", "👃", "👂", "😋"],
    es: {
      title: "Come una fruta despacito",
      labels: [
        "Toma una fruta (o imagínala). Mírala: ¿de qué color es?",
        "Tócala: ¿es suave, lisa o rugosa?",
        "Huélela despacio",
        "Dale un mordisco y escucha el sonido",
        "Mastica muy lento: ¿es dulce o ácida?",
      ],
    },
    en: {
      title: "Eat a fruit slowly",
      labels: [
        "Take a fruit (or imagine one). Look: what colour is it?",
        "Touch it: is it soft, smooth or rough?",
        "Smell it slowly",
        "Take a bite and listen to the sound",
        "Chew very slowly: is it sweet or sour?",
      ],
    },
  },
  // Ejercicios sumados por la dueña del producto (specs/039, 2026-11-28). Escritos para el aula («marchen»);
  // aquí le hablan a un solo niño («marcha») y la app va cambiando la indicación sola.
  {
    key: "semaforo",
    icon: "🚦",
    visual: "cue",
    phases: [10, 10, 10, 10, 10, 10],
    stepIcons: ["🟢", "🟡", "🔴", "🟢", "🟡", "🔴"],
    es: {
      title: "El semáforo",
      labels: [
        "¡Verde! Marcha en tu lugar",
        "¡Amarillo! Marcha en cámara lenta",
        "¡Rojo! Quédate quieto y suelta el aire despacito",
        "¡Verde! Marcha en tu lugar",
        "¡Amarillo! Marcha en cámara lenta",
        "¡Rojo! Quieto, y suelta el aire despacito",
      ],
    },
    en: {
      title: "The traffic light",
      labels: [
        "Green! March in place",
        "Yellow! March in slow motion",
        "Red! Freeze and slowly let your breath out",
        "Green! March in place",
        "Yellow! March in slow motion",
        "Red! Freeze, and slowly let your breath out",
      ],
    },
  },
  {
    key: "gato-despierta",
    icon: "🐱",
    visual: "cue",
    phases: [6, 7, 6, 7, 6, 7],
    stepIcons: ["🙆", "😌", "🙆", "😌", "🙆", "😌"],
    es: {
      title: "El gato que despierta",
      labels: [
        "Toma aire suave mientras estiras los brazos hacia arriba",
        "Suelta el aire mientras bajas los brazos y descansas los hombros",
        "Otra vez: toma aire y estira los brazos hacia arriba",
        "Suelta el aire y baja los brazos",
        "La última: estírate hacia arriba tomando aire",
        "Suelta el aire y descansa los hombros",
      ],
    },
    en: {
      title: "The waking cat",
      labels: [
        "Breathe in gently as you stretch your arms up",
        "Breathe out as you lower your arms and relax your shoulders",
        "Again: breathe in and stretch your arms up",
        "Breathe out and lower your arms",
        "Last one: stretch up as you breathe in",
        "Breathe out and relax your shoulders",
      ],
    },
  },
  {
    key: "arbol-viento",
    icon: "🌳",
    visual: "cue",
    phases: [8, 8, 8, 8, 8],
    stepIcons: ["🌳", "🍃", "🌬️", "🍃", "🌳"],
    es: {
      title: "El árbol al viento",
      labels: [
        "Pon los pies firmes en el suelo. Tus brazos son ramas",
        "El viento mueve tus ramas suave hacia un lado",
        "Y ahora hacia el otro lado. Respira a tu ritmo",
        "Sigue meciendo las ramas, suave, de un lado a otro",
        "El viento se calma. Deja los brazos quietos",
      ],
    },
    en: {
      title: "The tree in the wind",
      labels: [
        "Plant your feet firmly on the floor. Your arms are branches",
        "The wind gently moves your branches to one side",
        "And now to the other side. Breathe at your own pace",
        "Keep swaying your branches gently from side to side",
        "The wind calms down. Let your arms rest",
      ],
    },
  },
  {
    key: "mariposa",
    icon: "🦋",
    visual: "cue",
    phases: [6, 5, 7, 5, 7, 5, 7],
    stepIcons: ["🦋", "🌬️", "🌸", "🌬️", "🌸", "🌬️", "🌸"],
    es: {
      title: "La respiración de mariposa",
      labels: [
        "Dobla los codos y acerca las manos al pecho",
        "Toma aire suave por la nariz y abre los brazos",
        "Suelta el aire y vuelve a juntar las manos frente al pecho, despacio",
        "Toma aire y abre los brazos",
        "Suelta el aire y junta las manos, despacio",
        "Una vez más: toma aire y abre los brazos",
        "Suelta el aire y junta las manos",
      ],
    },
    en: {
      title: "Butterfly breathing",
      labels: [
        "Bend your elbows and bring your hands to your chest",
        "Breathe in gently through your nose and open your arms",
        "Breathe out and bring your hands back together in front of your chest, slowly",
        "Breathe in and open your arms",
        "Breathe out and bring your hands together, slowly",
        "One more time: breathe in and open your arms",
        "Breathe out and bring your hands together",
      ],
    },
  },
  {
    key: "arcoiris",
    icon: "🌈",
    visual: "cue",
    phases: [6, 7, 6, 7, 6, 7],
    stepIcons: ["☝️", "🌈", "☝️", "🌈", "☝️", "🌈"],
    es: {
      title: "El arcoíris",
      labels: [
        "Dibuja un arco en el aire con el dedo: toma aire mientras el dedo sube",
        "Suelta el aire mientras el dedo baja",
        "Ahora con la otra mano: toma aire mientras sube",
        "Suelta el aire mientras baja",
        "Otra vez con la primera mano: toma aire mientras sube",
        "Suelta el aire mientras baja",
      ],
    },
    en: {
      title: "The rainbow",
      labels: [
        "Draw an arc in the air with your finger: breathe in as your finger goes up",
        "Breathe out as your finger comes down",
        "Now with your other hand: breathe in as it goes up",
        "Breathe out as it comes down",
        "Again with your first hand: breathe in as it goes up",
        "Breathe out as it comes down",
      ],
    },
  },
];

/// Cómo se mueve la mascota mientras acompaña el ejercicio (animación CSS
/// `mascot-motion-<tipo>` en App.css) — imita lo que está haciendo el niño.
export type MascotMotion =
  | "jump"
  | "march"
  | "walk"
  | "turn"
  | "squat"
  | "stretch"
  | "clap"
  | "circle"
  | "push"
  | "freeze";

export interface MovementExercise {
  key: string;
  /** Movimiento de la mascota que lo acompaña. */
  motion: MascotMotion;
  /** Cursos (1-6) para los que es un movimiento MATEMÁTICO adecuado.
   * Ausente = movimiento genérico, sin contenido matemático (respaldo). */
  grades?: readonly number[];
  icon: string;
  es: string;
  en: string;
  seatedEs: string;
  seatedEn: string;
}

export const MOVEMENT_EXERCISES: MovementExercise[] = [
  {
    key: "saltos-estrella",
    motion: "jump",
    icon: "🐇",
    es: "Da un saltito suave en tu lugar.",
    en: "Do a gentle little jump in place.",
    seatedEs: "Abre y cierra los brazos por encima de la cabeza, en tu silla",
    seatedEn: "Open and close your arms above your head while seated",
  },
  {
    key: "marcha-cruzada",
    motion: "march",
    icon: "🦵",
    es: "Levanta un pie y bájalo. Luego el otro, sin salir de tu lugar.",
    en: "Lift one foot and put it down. Then the other, staying in place.",
    seatedEs: "En tu silla, levanta un pie y bájalo. Luego el otro.",
    seatedEn: "In your chair, lift one foot and put it down. Then the other.",
  },
  {
    key: "empujar-pared",
    motion: "clap",
    icon: "👏",
    es: "Junta tus manos y da un aplauso suave.",
    en: "Bring your hands together and clap gently.",
    seatedEs: "En tu silla, da un aplauso suave.",
    seatedEn: "In your chair, clap gently.",
  },
  {
    key: "animal-walks",
    motion: "stretch",
    icon: "🙌",
    es: "Sube tus brazos y bájalos despacito.",
    en: "Raise your arms and lower them slowly.",
    seatedEs: "En tu silla, sube tus brazos y bájalos despacito.",
    seatedEn: "In your chair, raise your arms and lower them slowly.",
  },
  {
    key: "congelados",
    motion: "freeze",
    icon: "🧊",
    es: "Mueve tus manos y luego déjalas quietas.",
    en: "Wiggle your hands, then hold them still.",
    seatedEs: "En tu silla, mueve tus manos y luego déjalas quietas.",
    seatedEn: "In your chair, wiggle your hands, then hold them still.",
  },
];

/// Elige al azar entre los ejercicios que NO están en `exclude` (los ya
/// hechos en esta sesión), para que no se repita el mismo. Si ya se usaron
/// todos, vuelve a elegir entre el catálogo completo — nunca deja al niño
/// sin pausa.
function pickFresh<T extends { key: string }>(
  items: readonly T[],
  exclude: readonly string[],
  rng: () => number,
  prefer: readonly string[] = [],
): T {
  const fresh = items.filter((e) => !exclude.includes(e.key));
  // Personalización: 6 de cada 10 veces, una pausa que a este niño le ayudó a acertar más
  // (pause-insights); el resto, variedad para que la experiencia no se repita.
  if (prefer.length > 0) {
    const liked = fresh.filter((e) => prefer.includes(e.key));
    if (liked.length > 0 && rng() < 0.6) return liked[Math.floor(rng() * liked.length)]!;
  }
  const pool = fresh.length > 0 ? fresh : items;
  return pool[Math.floor(rng() * pool.length)]!;
}

/**
 * Movimientos con contenido matemático (contar, patrones, valor posicional,
 * tablas, ángulos, plano cartesiano, porcentajes…) según el curso — mueven
 * el cuerpo y a la vez repasan lo que el niño está aprendiendo. Cortos
 * (~30 s), sin materiales, cada uno con versión sentado/a.
 */
export const MATH_MOVEMENT_EXERCISES: MovementExercise[] = [
  {
    key: "contar-saltos",
    motion: "jump",
    grades: [1],
    icon: "🔢",
    es: "Da 11 saltitos contando en voz alta del 1 al 11, y después cuenta hacia atrás del 11 al 1 agachándote poco a poco",
    en: "Do 11 little jumps counting out loud from 1 to 11, then count back from 11 to 1 while crouching down little by little",
    seatedEs: "Aplaude contando del 1 al 11 y después cuenta hacia atrás del 11 al 1 bajando las manos",
    seatedEn: "Clap counting from 1 to 11, then count back from 11 to 1 while lowering your hands",
  },
  {
    key: "dedos-que-suman",
    motion: "clap",
    grades: [1],
    icon: "🖐️",
    es: "Muestra 5 con tus dedos de todas las formas que puedas (3 y 2, 4 y 1, 5 y 0) y da un salto por cada forma",
    en: "Show 5 with your fingers in as many ways as you can (3 and 2, 4 and 1, 5 and 0) and jump once for each way",
    seatedEs: "Muestra 5 con tus dedos de todas las formas que puedas (3 y 2, 4 y 1…) y aplaude por cada una",
    seatedEn: "Show 5 with your fingers in as many ways as you can (3 and 2, 4 and 1…) and clap for each one",
  },
  {
    key: "patron-cuerpo",
    motion: "clap",
    grades: [1, 2],
    icon: "👏",
    es: "Repite este patrón 3 veces: aplauso, aplauso, salto. Después inventa tu propio patrón y hazlo 2 veces",
    en: "Repeat this pattern 3 times: clap, clap, jump. Then make up your own pattern and do it twice",
    seatedEs: "Repite 3 veces: aplauso, aplauso, golpe en la mesa. Después inventa tu propio patrón",
    seatedEn: "Repeat 3 times: clap, clap, tap the table. Then make up your own pattern",
  },
  {
    key: "figuras-en-el-aire",
    motion: "circle",
    grades: [1, 2],
    icon: "🔺",
    es: "De pie, dibuja en el aire con todo el brazo un círculo, un cuadrado y un triángulo bien grandes. ¿Cuántos lados tuvo cada uno?",
    en: "Standing up, draw a big circle, a square and a triangle in the air with your whole arm. How many sides did each one have?",
    seatedEs: "Dibuja en el aire con el dedo un círculo, un cuadrado y un triángulo. ¿Cuántos lados tuvo cada uno?",
    seatedEn: "Draw a circle, a square and a triangle in the air with your finger. How many sides did each one have?",
  },
  {
    key: "saltar-de-2-en-2",
    motion: "jump",
    grades: [2],
    icon: "🦘",
    es: "Salta de 2 en 2 hasta 20: un salto por cada número (2, 4, 6…)",
    en: "Skip count by 2s up to 20: one jump for each number (2, 4, 6…)",
    seatedEs: "Aplaude contando de 2 en 2 hasta 20 (2, 4, 6…)",
    seatedEn: "Clap while counting by 2s up to 20 (2, 4, 6…)",
  },
  {
    key: "decenas-y-unidades",
    motion: "jump",
    grades: [2, 3],
    icon: "🔟",
    es: "Muestra el 34 con el cuerpo: 3 saltos grandes (las decenas) y 4 aplausos (las unidades). Ahora haz el 52 y el 45",
    en: "Show 34 with your body: 3 big jumps (the tens) and 4 claps (the ones). Now do 52 and 45",
    seatedEs: "Muestra el 34: 3 golpes en la mesa (decenas) y 4 aplausos (unidades). Ahora el 52 y el 45",
    seatedEn: "Show 34: 3 taps on the table (tens) and 4 claps (ones). Now 52 and 45",
  },
  {
    key: "marcha-de-5-en-5",
    motion: "march",
    grades: [2, 3],
    icon: "🥁",
    es: "Marcha en el lugar contando de 5 en 5 hasta 50: di un número en cada paso",
    en: "March in place counting by 5s up to 50: say one number with each step",
    seatedEs: "Golpea suave la mesa contando de 5 en 5 hasta 50",
    seatedEn: "Tap the table gently counting by 5s up to 50",
  },
  {
    key: "tabla-saltando",
    motion: "jump",
    grades: [3, 4],
    icon: "✖️",
    es: "Elige la tabla del 3 o del 4 y di sus resultados en voz alta dando un salto con cada uno, desde × 1 hasta × 10 (3, 6, 9…)",
    en: "Pick the 3 or 4 times table and say its answers out loud, jumping with each one, from × 1 to × 10 (3, 6, 9…)",
    seatedEs: "Elige la tabla del 3 o del 4 y di sus resultados aplaudiendo con cada uno",
    seatedEn: "Pick the 3 or 4 times table and say its answers, clapping with each one",
  },
  {
    key: "cabeza-hombros-diez",
    motion: "squat",
    grades: [3],
    icon: "🙆",
    es: "Cuenta de 10 en 10 hasta 100 tocándote por turnos la cabeza, los hombros, las rodillas y los pies",
    en: "Count by 10s up to 100, touching your head, shoulders, knees and toes in turn",
    seatedEs: "Cuenta de 10 en 10 hasta 100 tocándote por turnos la cabeza, los hombros y las rodillas",
    seatedEn: "Count by 10s up to 100, touching your head, shoulders and knees in turn",
  },
  {
    key: "perimetro-en-pasos",
    motion: "walk",
    grades: [3, 4, 5],
    icon: "👣",
    es: "Camina alrededor de una mesa o una alfombra contando tus pasos: ¡ese es su perímetro medido en pasos!",
    en: "Walk around a table or a rug counting your steps: that's its perimeter measured in steps!",
    seatedEs: "Recorre con el dedo el borde de un cuaderno contando cuántos dedos mide cada lado, y súmalos",
    seatedEn: "Trace the edge of a notebook with your finger counting how many fingers each side measures, and add them up",
  },
  {
    key: "poses-simetricas",
    motion: "stretch",
    grades: [4],
    icon: "🦋",
    es: "Haz 3 poses simétricas (iguales a ambos lados de tu cuerpo) y 3 que no lo sean. ¿Dónde está tu línea de simetría?",
    en: "Make 3 symmetrical poses (the same on both sides of your body) and 3 that aren't. Where is your line of symmetry?",
    seatedEs: "Con los brazos, haz 3 poses simétricas y 3 que no lo sean",
    seatedEn: "With your arms, make 3 symmetrical poses and 3 that aren't",
  },
  {
    key: "angulos-con-brazos",
    motion: "stretch",
    grades: [4, 5, 6],
    icon: "📐",
    es: "Con los brazos forma un ángulo recto (una L), uno agudo (más cerrado) y uno obtuso (más abierto). Repite la serie 3 veces",
    en: "Use your arms to make a right angle (an L), an acute angle (narrower) and an obtuse angle (wider). Repeat the set 3 times",
    seatedEs: "Con los antebrazos forma un ángulo recto, uno agudo y uno obtuso, 3 veces",
    seatedEn: "Use your forearms to make a right, an acute and an obtuse angle, 3 times",
  },
  {
    key: "giros-en-fracciones",
    motion: "turn",
    grades: [4, 5],
    icon: "🔄",
    es: "Gira 1/4 de vuelta, luego 1/2 vuelta y luego 1/4 más. ¿Diste una vuelta completa? ¿Hacia dónde quedaste mirando?",
    en: "Turn 1/4 of a turn, then 1/2 a turn, then 1/4 more. Did you make a full turn? Which way are you facing?",
    seatedEs: "Con el brazo estirado, señala 1/4 de vuelta, luego 1/2 y luego 1/4 más. ¿Completaste la vuelta?",
    seatedEn: "With your arm stretched out, point 1/4 of a turn, then 1/2, then 1/4 more. Did you complete the turn?",
  },
  {
    key: "pasos-cartesianos",
    motion: "walk",
    grades: [5],
    icon: "🗺️",
    es: "Imagina una cuadrícula en el suelo: desde tu lugar, da 3 pasos a la derecha y 2 hacia adelante, ¡llegaste al punto (3, 2)! Vuelve y ve al (1, 4)",
    en: "Imagine a grid on the floor: from where you are, take 3 steps right and 2 forward. You reached the point (3, 2)! Go back and go to (1, 4)",
    seatedEs: "Con el dedo sobre la mesa, avanza 3 a la derecha y 2 hacia arriba: el punto (3, 2). Ahora ve al (1, 4)",
    seatedEn: "With your finger on the table, move 3 right and 2 up: the point (3, 2). Now go to (1, 4)",
  },
  {
    key: "multiplos-saltando",
    motion: "jump",
    grades: [5, 6],
    icon: "🎯",
    es: "Cuenta del 1 al 30 en voz alta: salta en los múltiplos de 3 y aplaude en los de 5. ¿Qué haces en el 15?",
    en: "Count from 1 to 30 out loud: jump on multiples of 3 and clap on multiples of 5. What do you do on 15?",
    seatedEs: "Cuenta del 1 al 30: golpea la mesa en los múltiplos de 3 y aplaude en los de 5. ¿Y en el 15?",
    seatedEn: "Count from 1 to 30: tap the table on multiples of 3 and clap on multiples of 5. And on 15?",
  },
  {
    key: "giros-en-grados",
    motion: "turn",
    grades: [6],
    icon: "🧭",
    es: "Gira 90°, luego 180° y luego 90° más. ¿Cuántos grados giraste en total? ¿Quedaste mirando hacia el mismo lado?",
    en: "Turn 90°, then 180°, then 90° more. How many degrees did you turn in total? Are you facing the same way?",
    seatedEs: "Con el brazo, señala giros de 90°, 180° y 90° más. ¿Cuántos grados sumaste?",
    seatedEn: "With your arm, point out turns of 90°, 180° and 90° more. How many degrees did that add up to?",
  },
  {
    key: "sentadillas-porcentaje",
    motion: "squat",
    grades: [6],
    icon: "💯",
    es: "Haz 10 sentadillas: en la 5.ª di «¡50 %!», en la 8.ª «¡80 %!» y en la 10.ª «¡100 %!»",
    en: "Do 10 squats: on the 5th say “50%!”, on the 8th “80%!” and on the 10th “100%!”",
    seatedEs: "Levanta los brazos 10 veces: en la 5.ª di «¡50 %!», en la 8.ª «¡80 %!» y en la 10.ª «¡100 %!»",
    seatedEn: "Raise your arms 10 times: on the 5th say “50%!”, on the 8th “80%!” and on the 10th “100%!”",
  },
  {
    key: "pasos-y-aplausos",
    motion: "walk",
    grades: [6],
    icon: "⚖️",
    es: "Por cada 2 pasos que das, aplaude 1 vez. Camina 12 pasos: ¿cuántos aplausos diste? Esa es la razón 2 : 1",
    en: "For every 2 steps you take, clap once. Walk 12 steps: how many claps did you make? That's the ratio 2 : 1",
    seatedEs: "Por cada 2 golpes en la mesa, aplaude 1 vez. Haz 12 golpes: ¿cuántos aplausos diste?",
    seatedEn: "For every 2 taps on the table, clap once. Do 12 taps: how many claps did you make?",
  },
];

export function randomBreathing(
  exclude: readonly string[] = [],
  rng: () => number = Math.random,
  prefer: readonly string[] = [],
  maxSeconds = Infinity,
): BreathingExercise {
  const fit = BREATHING_EXERCISES.filter((e) => !exclude.includes(e.key) && e.phases.reduce((s, p) => s + p, 0) <= maxSeconds);
  return pickFresh(fit.length > 0 ? fit : BREATHING_EXERCISES, exclude, rng, prefer);
}

/// Regulation is a simple physical break, not another math task, at every grade.
export function randomMovement(
  exclude: readonly string[] = [],
  rng: () => number = Math.random,
  _grade?: number,
  prefer: readonly string[] = [],
): MovementExercise {
  return pickFresh(MOVEMENT_EXERCISES, exclude, rng, prefer);
}

/** Pausas que le ayudaron a este niño: medidas al menos 2 veces y con más aciertos después que antes. */
export function helpfulPauseKeys(items: readonly { key: string; measured: number; lift: number | null }[]): string[] {
  return items.filter((i) => i.measured >= 2 && (i.lift ?? 0) > 0).map((i) => i.key);
}
