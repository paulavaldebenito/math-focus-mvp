
## Clave de avisos de Mercado Pago (obligatoria en producción)

Desde esta versión, el servidor en producción rechaza los avisos de Mercado Pago si falta `MP_WEBHOOK_SECRET`.
Antes de publicar, confirma que esa variable está configurada en AWS con la clave secreta de avisos del panel de Mercado Pago.
Si falta, los pagos igual se confirman cuando la familia abre su plan, pero los avisos automáticos se ignoran.
