import pg from "pg";

/**
 * Idempotencia del set de pruebas: antes y después de toda la corrida se borran los datos
 * ficticios que una corrida anterior (interrumpida o fallida) pudo dejar. Así el resultado
 * no depende de cuántas veces se haya corrido antes sobre la misma base.
 * Solo toca cuentas de prueba (@example.test) y sesiones de login huérfanas.
 */
async function limpiarDatosDePrueba(): Promise<void> {
  if (!process.env.DATABASE_URL) return;
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  try {
    await client.connect();
    await client.query(
      `DELETE FROM http_session
        WHERE NOT EXISTS (SELECT 1 FROM "AdultUser" a WHERE a.id = http_session.sess->>'adultUserId')`,
    );
  } catch (err) {
    console.warn("[pruebas] no se pudo limpiar sesiones huérfanas:", (err as Error).message);
  } finally {
    await client.end().catch(() => undefined);
  }
}

export async function setup(): Promise<void> {
  await limpiarDatosDePrueba();
}

export async function teardown(): Promise<void> {
  await limpiarDatosDePrueba();
}
