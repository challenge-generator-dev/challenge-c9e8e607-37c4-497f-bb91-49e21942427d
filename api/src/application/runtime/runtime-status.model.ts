export type RuntimeReadinessStatus = 'READY' | 'NOT_READY';

export type RuntimeCheckStatus = 'UP' | 'DOWN';

/**
 * Resultado individual de una comprobación de dependencias. El detalle debe
 * describir el estado sin incluir credenciales, tokens ni configuración sensible.
 */
export interface RuntimeCheck {
  name: string;
  status: RuntimeCheckStatus;
  detail?: string;
}

/**
 * Fotografía del estado de ejecución que expone la API en el endpoint de salud.
 */
export interface RuntimeStatus {
  status: RuntimeReadinessStatus;
  checks: RuntimeCheck[];
  timestamp: string;
}

/**
 * Construye un estado coherente a partir de las comprobaciones ejecutadas.
 * Basta con que una dependencia esté caída para que el servicio no esté listo.
 */
export function createRuntimeStatus(
  checks: RuntimeCheck[],
  timestamp: string = new Date().toISOString(),
): RuntimeStatus {
  const snapshot = checks.map((check) => ({ ...check }));
  const ready = snapshot.every((check) => check.status === 'UP');

  return {
    status: ready ? 'READY' : 'NOT_READY',
    checks: snapshot,
    timestamp,
  };
}

export function isRuntimeReady(runtimeStatus: RuntimeStatus): boolean {
  return runtimeStatus.status === 'READY';
}