/**
 * En producción, un aviso de Mercado Pago sin clave de firma configurada se rechaza: así nadie puede
 * disparar consultas de cobro enviando avisos falsos. Fuera de producción se acepta para pruebas locales.
 * El estado del pago se sigue sincronizando al abrir el plan, así que rechazar el aviso no pierde pagos.
 */
export function webhookSecretMissing(secret: string | undefined, nodeEnv: string | undefined): boolean {
  return !secret && nodeEnv === "production";
}
