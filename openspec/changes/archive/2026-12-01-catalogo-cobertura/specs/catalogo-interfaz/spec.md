## MODIFIED Requirements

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

## ADDED Requirements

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
