# guia-estilos Specification

## Purpose
Página `/guia-estilos`, disponible solo en desarrollo, que muestra en vivo el catálogo de interfaz con controles de modo, idioma y acento, para que un dev vea cómo se ve y se usa cada pieza antes de construir una pantalla.

## Requirements

### Requirement: Acceso solo en desarrollo
La guía de estilos SHALL estar disponible en la ruta `/guia-estilos` cuando el cliente corre en modo desarrollo, sin pedir login, PIN familiar ni perfil infantil. En el build de producción, la guía MUST NOT existir: ni su ruta ni su código.

#### Scenario: Abrir la guía en desarrollo
- **WHEN** un dev abre `http://localhost:5173/guia-estilos` con el cliente en modo desarrollo
- **THEN** ve la guía de estilos sin pasar por el login

#### Scenario: Ruta en producción
- **WHEN** se visita `/guia-estilos` en el build de producción
- **THEN** se muestra la app normal, como en cualquier ruta desconocida, y la guía no aparece

#### Scenario: Código fuera del bundle de producción
- **WHEN** se genera el build de producción del cliente
- **THEN** ningún archivo del bundle contiene el código de la guía ni del catálogo

### Requirement: Sin entradas desde la app
La app SHALL NOT mostrar botones ni enlaces hacia la guía en ninguna de sus pantallas. La ruta MUST quedar documentada en `README.md`.

#### Scenario: Pantallas de la app
- **WHEN** un dev recorre la app en modo desarrollo (login, práctica, panel familia)
- **THEN** no encuentra ningún botón ni enlace hacia la guía

### Requirement: Contenido renderizado desde el catálogo
La guía SHALL mostrar todas las entradas del catálogo agrupadas por categoría, con navegación por categoría. Cada entrada MUST mostrar su nombre, su estado (✅ usar o ⚠️ legado), cuándo usarla, su reemplazo si es legada, y una muestra en vivo: muestras de color, texto, espacio o radio para los tokens, y cada ejemplo renderizado con su tabla de props para los componentes.

#### Scenario: Componente con ejemplos
- **WHEN** el dev abre la sección de `AnswerOption`
- **THEN** ve cada ejemplo del catálogo renderizado con el componente real y la lista de sus props

#### Scenario: Pieza legada
- **WHEN** el dev ve una entrada ⚠️ legado
- **THEN** la entrada se distingue visualmente de las ✅ y muestra qué pieza usar en su lugar

### Requirement: Control de modo claro/oscuro
La guía SHALL ofrecer un control para mostrar todas las muestras en modo claro u oscuro, sin depender de la preferencia del sistema operativo. Fuera de la guía, la app MUST seguir eligiendo el modo según el sistema operativo, igual que antes.

#### Scenario: Forzar modo oscuro
- **WHEN** el dev elige modo oscuro con el sistema operativo en modo claro
- **THEN** todas las muestras de la guía usan los tokens oscuros

#### Scenario: La app no cambia
- **WHEN** un usuario usa la app fuera de la guía
- **THEN** el modo claro u oscuro sigue la preferencia de su sistema operativo

### Requirement: Control de idioma
La guía SHALL ofrecer un control ES/EN que cambie el idioma de los ejemplos que reciben idioma.

#### Scenario: Cambiar a inglés
- **WHEN** el dev elige EN
- **THEN** los componentes de respuesta de la guía muestran sus textos en inglés

### Requirement: Control de acento de interés
La guía SHALL ofrecer un control para aplicar como acento cada uno de los colores reales a los que se asocian los intereses (los 5 colores distintos más el acento de marca por defecto), con los mismos tokens que usa la práctica.

#### Scenario: Cambiar el acento
- **WHEN** el dev elige el acento de un interés
- **THEN** las muestras que usan el acento de interés se ven con ese color, igual que en la pantalla de práctica

#### Scenario: Sin interés
- **WHEN** el dev elige el acento por defecto
- **THEN** las muestras usan el color de marca, como cuando no hay interés activo

### Requirement: Sección de inventario de componentes
La guía SHALL mostrar el inventario de componentes (los que existen sin entrada completa) en una sección propia, llamada "Inventario" y accesible desde la navegación. Por cada componente del inventario MUST mostrar su nombre, su ruta y su descripción, y la sección MUST indicar cuántos componentes están documentados y cuántos están en el inventario.

#### Scenario: Ver qué existe aunque no esté documentado
- **WHEN** el dev abre la sección "Inventario"
- **THEN** ve cada componente del inventario con su ruta y su descripción, y el conteo de documentados y del inventario
