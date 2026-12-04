# catalogo-interfaz Specification

## Purpose
Catálogo único de tokens y componentes de interfaz del cliente: dice qué pieza usar (✅) y cuál evitar (⚠️ legado), para que devs y agentes construyan pantallas sin inventar piezas nuevas.

## Requirements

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
Las instrucciones del proyecto (`CLAUDE.md`) y las de los agentes que crean interfaz SHALL exigir que, antes de crear o modificar una interfaz, se consulte el catálogo; que se usen solo piezas ✅; y que no se usen piezas ⚠️ en código nuevo. Cuando una pieza no esté documentada en el catálogo, las instrucciones MUST exigir buscarla primero en el inventario de pendientes y en `client/src/components/`: si existe, se documenta en el catálogo (como ✅ o ⚠️) y se usa; solo si no existe en ningún lado se crea una pieza nueva, que se registra en el catálogo en el mismo cambio que la crea.

#### Scenario: Instrucción presente para agentes
- **WHEN** un agente que crea interfaz (por ejemplo `juegos-de-respuesta`) lee sus instrucciones
- **THEN** encuentra la regla que lo envía al catálogo y la ubicación del archivo

#### Scenario: Pieza existente pero no documentada
- **WHEN** una pantalla nueva necesita una pieza que no tiene entrada en el catálogo, pero sí aparece en el inventario de pendientes
- **THEN** la regla indica usar esa pieza y pasarla del inventario a una entrada completa del catálogo, en vez de crear una nueva

#### Scenario: Pieza faltante
- **WHEN** una pantalla nueva necesita una pieza que no está ni en el catálogo, ni en el inventario de pendientes, ni en `client/src/components/`
- **THEN** la regla indica crearla y registrarla en el catálogo como ✅, con props y ejemplo, en el mismo cambio

### Requirement: Inventario de componentes pendientes
El catálogo SHALL incluir un inventario de los componentes de `client/src/components/` que aún no tienen una entrada completa. Cada elemento del inventario MUST indicar la ruta del archivo y una descripción de una línea de lo que hace, para que personas y agentes sepan que la pieza existe.

#### Scenario: Componente aún no documentado
- **WHEN** un agente busca una pieza para mostrar un gráfico de barras
- **THEN** encuentra en el inventario `ReviewedBarChart`, con su ruta y su descripción, aunque no tenga una entrada completa

### Requirement: Cobertura verificada de componentes
Una suite de tests del cliente SHALL verificar que cada archivo de componente en `client/src/components/` (excluidos los tests) esté documentado como entrada del catálogo o listado en el inventario de pendientes, y que ninguna entrada ni elemento del inventario apunte a un archivo que no existe. Un mismo archivo MUST NOT aparecer a la vez como entrada completa y como pendiente.

#### Scenario: Componente nuevo sin registrar
- **WHEN** alguien agrega un archivo de componente a `client/src/components/` sin registrarlo en el catálogo ni en el inventario
- **THEN** los tests del catálogo fallan nombrando ese archivo

#### Scenario: Componente borrado
- **WHEN** alguien borra un componente que sigue registrado en el catálogo o en el inventario
- **THEN** los tests del catálogo fallan nombrando la entrada que quedó sin archivo

#### Scenario: Componente documentado dos veces
- **WHEN** un componente tiene una entrada completa y además sigue en el inventario de pendientes
- **THEN** los tests del catálogo fallan nombrando ese archivo

### Requirement: Cobertura completa de tokens globales
El catálogo SHALL incluir todos los tokens globales del cliente, es decir, las variables CSS declaradas en las reglas `:root` o `[data-theme]` de sus hojas de estilos, y los tokens que el código define en línea para toda una pantalla, como `--interest-accent`. Una suite de tests MUST fallar si un token global del CSS no está en el catálogo. Las variables locales de un componente (declaradas en otros selectores) no son tokens y MUST NOT exigirse.

#### Scenario: Token global nuevo sin registrar
- **WHEN** alguien agrega `--nuevo-color` en la regla `:root` de una hoja de estilos sin agregarlo al catálogo
- **THEN** los tests del catálogo fallan nombrando `--nuevo-color`

#### Scenario: Variable local de un componente
- **WHEN** una hoja de estilos declara `--amp` dentro del selector de una animación
- **THEN** los tests no exigen que `--amp` esté en el catálogo

#### Scenario: Token definido en línea
- **WHEN** el catálogo registra `--interest-accent`, que no se declara en ninguna hoja de estilos
- **THEN** los tests verifican que el código del cliente lo define, en vez de buscarlo en el CSS
