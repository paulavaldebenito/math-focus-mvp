## Purpose

Catálogo único de tokens y componentes de interfaz del cliente: dice qué pieza usar (✅) y cuál evitar (⚠️ legado), para que devs y agentes construyan pantallas sin inventar piezas nuevas.

## ADDED Requirements

### Requirement: Catálogo como fuente única de verdad
El cliente SHALL tener un único catálogo de interfaz, legible como código fuente por personas y agentes, que registre los tokens de diseño y los componentes reutilizables. La guía de estilos y los tests MUST obtener su contenido de ese catálogo; ninguna otra lista de componentes o tokens MUST existir en paralelo.

#### Scenario: La guía se alimenta del catálogo
- **WHEN** se agrega una entrada nueva al catálogo
- **THEN** la entrada aparece en la guía de estilos sin editar ningún otro archivo de la guía

#### Scenario: Un agente consulta el catálogo
- **WHEN** un agente necesita saber qué botón usar para la acción principal de una pantalla
- **THEN** encuentra en el catálogo la entrada ✅ correspondiente, con su descripción de uso, props y un ejemplo

### Requirement: Contenido de cada entrada
Cada entrada del catálogo SHALL indicar: nombre, categoría (token, primitiva o componente de respuesta), estado (✅ usar o ⚠️ legado), cuándo usarla y, para componentes, sus props y al menos un ejemplo de uso. Cada entrada ⚠️ MUST nombrar la entrada ✅ que la reemplaza.

#### Scenario: Entrada legada con reemplazo
- **WHEN** una clase está marcada ⚠️ legado (por ejemplo `.btn-family`)
- **THEN** la entrada indica qué pieza ✅ usar en su lugar

#### Scenario: Entrada legada sin reemplazo
- **WHEN** una entrada ⚠️ no declara un reemplazo
- **THEN** los tests del catálogo fallan señalando esa entrada

### Requirement: Cobertura de la versión 1
El catálogo SHALL cubrir en su versión 1: los tokens de color, tipografía, espacios, radios y sombras definidos en el CSS del cliente; las primitivas de botones y campos, incluido el componente `Button`; y los componentes de respuesta `AnswerOption`, `BalloonAnswer` y `MazeAnswer`.

#### Scenario: Tokens de color presentes
- **WHEN** se revisa la categoría de tokens de color
- **THEN** incluye los tokens semánticos del cliente (marca, éxito, alerta, información, estrella, coral, tinta y superficie) con su uso previsto

#### Scenario: Componentes de respuesta presentes
- **WHEN** se revisa la categoría de componentes de respuesta
- **THEN** incluye `AnswerOption`, `BalloonAnswer` y `MazeAnswer`, cada uno con al menos un ejemplo

### Requirement: Consistencia con el código y el CSS
Una suite de tests del cliente SHALL verificar que el catálogo coincide con el código real: cada componente ✅ existe y renderiza cada uno de sus ejemplos sin errores; cada token del catálogo está definido en el CSS del cliente; y cada clase CSS catalogada existe en alguna hoja de estilos del cliente. Esta suite MUST correr junto al resto de los tests del cliente (`npm test`) y, por lo tanto, en CI.

#### Scenario: Token eliminado del CSS
- **WHEN** alguien elimina del CSS un token que sigue en el catálogo
- **THEN** los tests del catálogo fallan nombrando ese token

#### Scenario: Ejemplo que ya no renderiza
- **WHEN** cambian las props de un componente ✅ y uno de sus ejemplos del catálogo deja de ser válido
- **THEN** los tests del catálogo fallan nombrando el componente y el ejemplo

### Requirement: Uso obligatorio al crear interfaces
Las instrucciones del proyecto (`CLAUDE.md`) y las de los agentes que crean interfaz SHALL exigir que, antes de crear o modificar una interfaz, se consulte el catálogo; que se usen solo piezas ✅; que no se usen piezas ⚠️ en código nuevo; y que, si falta una pieza, se agregue al catálogo en vez de crear un estilo o componente aparte.

#### Scenario: Instrucción presente para agentes
- **WHEN** un agente que crea interfaz (por ejemplo `juegos-de-respuesta`) lee sus instrucciones
- **THEN** encuentra la regla que lo envía al catálogo y la ubicación del archivo

#### Scenario: Pieza faltante
- **WHEN** una pantalla nueva necesita un componente que no está en el catálogo
- **THEN** la regla indica agregarlo al catálogo como ✅, con props y ejemplo, en el mismo cambio que lo crea
