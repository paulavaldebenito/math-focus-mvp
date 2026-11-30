# 037 · Panel Eureka: métricas de uso para la dueña del producto

**Pedido (2026-11-28):** «¿dónde quedan registradas las métricas de uso?», «quiero que quede guardada la info», «¿pero
para mí?», «¿quedará guardado el uso diario hasta en un año?».

Los datos de uso siempre se guardaron en la base de producción, sin borrarse con el tiempo, pero nadie podía
verlos sin consultar la base. Este panel es la forma de que la dueña del producto los mire y los descargue.

## Quién lo ve

- Solo las cuentas de `ADMIN_EMAILS`, igual que el modo revisión con `REVIEWER_EMAILS`.
  - En producción es el parámetro `CorreosAdministracion` de la pila (`infra/eureka.yaml`), con
    contacto@eurekalatam.com.
  - Sin la variable, nadie lo ve.
- El servidor lo exige en cada llamada: sin sesión responde 401 y con otra cuenta 403.
- Seguridad: la cuenta contacto@eurekalatam.com tiene que existir **antes** de configurar la variable, para que
  nadie más pueda registrarse con ese correo.

## Qué muestra (solo números agregados, nunca nombres de niños)

- **Resumen:**
  - familias y niños registrados;
  - cuántos terminaron el diagnóstico y cuántos practicaron alguna vez;
  - activos en los últimos 7 y 30 días;
  - cuántos volvieron (2 días distintos o más);
  - cuántos llevan 5 días o más sin practicar;
  - prácticas terminadas, respuestas, % de aciertos y días de práctica por niño.
- **Uso por código** (BEACERECEDA, STEMUDD, VALDEBENITO, XIULING…): familias, niños, cuántos practicaron, activos en
  7 días, prácticas y última práctica.
- **Día a día:** 7, 30, 90 días o 1 año, incluidos los días sin uso. Los días son de la hora de Chile.
- **Formas de responder:** botones, globos, laberinto, escalera y ruleta, con respuestas y % de aciertos.
- **Descargas para Excel** (CSV con «;» y tildes), de todo el historial:
  - uso diario;
  - por niño: «Niño 1», «Niño 2»… según orden de registro, sin nombre ni id;
  - por código.

Quedan fuera las cuentas de prueba (`@example.test`) y las propias cuentas de administración.

## Técnica

- La lógica pura está en `server/src/domain/adminMetrics.ts`.
- El servidor está en `server/src/routes/admin.ts`:
  - `GET /api/admin/metrics?dias=` (7 a 366);
  - `GET /api/admin/export/{diario|ninos|codigos}.csv`.
- El cliente está en `client/src/screens/AdminScreen.tsx`, con el botón «📊 Panel Eureka» arriba de la app. Es
  una herramienta interna, así que va solo en español.
- El CSV neutraliza textos que Excel podría ejecutar como fórmula.
- No crea tablas nuevas: lee `Session`, `Attempt`, `ChildProfile`, `AdultUser` y `Subscription`.

## Pruebas

- `adminMetrics.test.ts`: cálculos, días sin uso, por código, CSV sin nombres.
- `admin.integration.test.ts`:
  - 401 sin sesión y 403 para otra familia;
  - la cuenta de administración ve los datos;
  - el CSV no trae el nombre del niño.
- `AdminScreen.test.tsx`: la pantalla, el cambio de período y las descargas.
