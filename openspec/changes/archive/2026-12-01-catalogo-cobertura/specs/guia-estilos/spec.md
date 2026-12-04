## ADDED Requirements

### Requirement: Sección de inventario de componentes
La guía SHALL mostrar el inventario de componentes (los que existen sin entrada completa) en una sección propia, llamada "Inventario" y accesible desde la navegación. Por cada componente del inventario MUST mostrar su nombre, su ruta y su descripción, y la sección MUST indicar cuántos componentes están documentados y cuántos están en el inventario.

#### Scenario: Ver qué existe aunque no esté documentado
- **WHEN** el dev abre la sección "Inventario"
- **THEN** ve cada componente del inventario con su ruta y su descripción, y el conteo de documentados y del inventario
