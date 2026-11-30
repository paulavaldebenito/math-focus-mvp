# Publicar la app desde VS Code

La versión verificada de la interfaz está en la rama **`preparacion-produccion`** de
`paulavaldebenito/math-focus-mvp` (código del rediseño y la aventura: commit `3a05b7b`). No incluye cambios
en el servidor, la base de datos ni `infra`.

## 1. Descargar la versión en VS Code

1. Abre la carpeta `math-focus-mvp` en VS Code.
2. En la esquina inferior izquierda, elige la rama `preparacion-produccion`.
3. Abre **Control de código fuente → … → Extraer (Pull)** para descargar el último cambio.

Si tienes cambios locales sin guardar en esa carpeta, guarda una copia antes de extraer.

## 2. Comprobar y compilar

Abre **Terminal → Nueva terminal** en VS Code y ejecuta:

```bash
cd client
npm ci
npm test
cd ..
bash scripts/construir-web.sh
```

El último comando deja la web lista en `.despliegue/web` y comprueba que no apunte a `localhost`.

## 3. Publicar en AWS

Necesitas el perfil de AWS `eureka` ya configurado en tu computador. Ejecuta:

```bash
bash scripts/publicar-web.sh
```

Cuando pregunte, escribe `si` y presiona Enter. El script sube solamente la interfaz a S3 e invalida
CloudFront; no despliega el servidor ni cambia la base de datos.

## 4. Revisar

Cuando termine la invalidación, abre `https://app.eurekalatam.com/` y recarga. Comprueba ingreso, mapa,
una práctica, los juegos y el panel familiar con una cuenta de prueba.

## Qué se verificó antes de subir

248 pruebas aprobadas en 47 archivos, TypeScript, compilación de producción y lint sin errores, y
recorridos con servicios simulados en celular y computador. La ruleta del inicio eligió una historia y
abrió la actividad con ese tema; la escalera quedó bajo las alternativas; el enunciado y sus emoticones
coincidieron. La aventura mostró la misión diaria, el próximo regalo e insignias reales, y al terminar una
práctica celebró solamente la misión y los regalos nuevos confirmados por el servidor. No hubo errores de
consola ni desbordamiento horizontal. No se usaron cuentas ni registros reales.

**Falta:** publicar en AWS y comprobar el recorrido con el servidor real.

## Clave de avisos de Mercado Pago (obligatoria en producción)

Desde esta versión, el servidor en producción rechaza los avisos de Mercado Pago si falta `MP_WEBHOOK_SECRET`.
Antes de publicar, confirma que esa variable está configurada en AWS con la clave secreta de avisos del panel de Mercado Pago.
Si falta, los pagos igual se confirman cuando la familia abre su plan, pero los avisos automáticos se ignoran.
