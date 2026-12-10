// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { RuntimeConfig } from '../../config/runtime-config.model';
import { StorageHealthPort } from '../ports/storage-health.port';
import { RuntimeStatus } from './runtime-status.model';

export type StorageFailureKind = 'ACCESS' | 'CONNECTIVITY' | 'UNKNOWN';

/**
 * Forma estructural mínima de la sonda de almacenamiento. El runtime solo
 * necesita una operación de verificación; el adaptador concreto puede exponerla
 * con el nombre que defina el puerto.
 */
export interface StorageHealthProbe {
  check(): Promise<unknown>;
}

export class RuntimeConfigurationError extends Error {
  readonly missingFields: readonly string[];

  constructor(missingFields: readonly string[]) {
    super(
      `Configuración de runtime incompleta: faltan ${missingFields.join(', ')}`,
    );
    this.name = 'RuntimeConfigurationError';
    this.missingFields = [...missingFields];
  }
}

export class StorageReadinessError extends Error {
  readonly kind: StorageFailureKind;
  readonly reason: string;

  constructor(kind: StorageFailureKind, reason: string) {
    super(`Readiness de almacenamiento fallida (${kind}): ${reason}`);
    this.name = 'StorageReadinessError';
    this.kind = kind;
    this.reason = reason;
  }
}

export {
  RuntimeConfigurationError as ConfigurationError,
  StorageReadinessError as StorageUnavailableError,
};

const SENSITIVE_WORD_PATTERN =
  /secret|token|credential|password|authorization|access[_-]?key/i;
const SAFE_DESCRIPTOR_PATTERN = /^[A-Za-z0-9_.-]{1,64}$/;

const FAILURE_REASONS: Record<StorageFailureKind, string> = {
  ACCESS:
    'El acceso al almacenamiento de órdenes fue rechazado; revisa los permisos del rol o de las credenciales configuradas.',
  CONNECTIVITY:
    'No fue posible conectar con el almacenamiento de órdenes dentro del tiempo esperado.',
  UNKNOWN:
    'No fue posible verificar la disponibilidad del almacenamiento de órdenes.',
};

/**
 * Orquesta la validación de configuración y la sonda de dependencias. No
 * conoce el adaptador HTTP ni el cliente de DynamoDB: recibe la configuración
 * ya cargada y un puerto de salud inyectado, lo que permite aislar la fase con
 * dobles en memoria.
 */
export class OrdersRuntime {
  constructor(
    private readonly config: RuntimeConfig,
    private readonly storageHealth: StorageHealthPort | StorageHealthProbe,
  ) {}

  async assertReady(): Promise<RuntimeStatus> {
    throw new Error('TODO(reto): assertReady');
  }

  private findMissingConfigurationFields(): string[] {
    throw new Error('TODO(reto): findMissingConfigurationFields');
  }

  private async probeStorage(): Promise<unknown> {
    throw new Error('TODO(reto): probeStorage');
  }

  private interpretProbeResult(result: unknown): { up: boolean } {
    if (result === undefined || result === null || result === true) {
      return { up: true };
    }
    if (result === false) {
      return { up: false };
    }
    if (typeof result === 'string') {
      return { up: ['UP', 'OK', 'READY', 'HEALTHY'].includes(result.toUpperCase()) };
    }
    if (typeof result === 'object') {
      const record = result as Record<string, unknown>;
      const rawStatus = record.status ?? record.state ?? record.health;
      if (typeof rawStatus === 'string') {
        return {
          up: ['UP', 'OK', 'READY', 'HEALTHY', 'PASS'].includes(
            rawStatus.toUpperCase(),
          ),
        };
      }
      if (typeof record.ok === 'boolean') {
        return { up: record.ok };
      }
    }
    return { up: true };
  }
}

function collectErrorText(error: unknown): string {
  if (error instanceof Error) {
    const code = (error as { code?: unknown }).code;
    return `${error.name} ${error.message} ${
      typeof code === 'string' ? code : ''
    }`;
  }
  if (typeof error === 'string') {
    return error;
  }
  return '';
}

function classifyStorageFailure(error: unknown): StorageFailureKind {
  const text = collectErrorText(error).toLowerCase();

  if (
    /accessdenied|access denied|unauthorized|forbidden|\b403\b|credential|signature|token|auth/.test(
      text,
    )
  ) {
    return 'ACCESS';
  }
  if (
    /timeout|timed out|etimedout|econnrefused|econnreset|enotfound|eai_again|network|socket|connect/.test(
      text,
    )
  ) {
    return 'CONNECTIVITY';
  }
  return 'UNKNOWN';
}

/**
 * Construye una descripción pública a partir de metadatos no sensibles. El
 * mensaje y la causa cruda del error original nunca se copian: pueden incluir
 * credenciales, endpoints con datos de sesión o material de conexión.
 */
function buildPublicReason(error: unknown): string {
  const kind = classifyStorageFailure(error);
  const descriptors: string[] = [];

  if (error && typeof error === 'object') {
    const code = (error as { code?: unknown }).code;
    const name = (error as { name?: unknown }).name;

    if (
      typeof code === 'string' &&
      SAFE_DESCRIPTOR_PATTERN.test(code) &&
      !SENSITIVE_WORD_PATTERN.test(code)
    ) {
      descriptors.push(`código=${code}`);
    }
    if (
      typeof name === 'string' &&
      SAFE_DESCRIPTOR_PATTERN.test(name) &&
      !SENSITIVE_WORD_PATTERN.test(name)
    ) {
      descriptors.push(`tipo=${name}`);
    }
  }

  const detail =
    descriptors.length > 0 ? ` Detalle técnico: ${descriptors.join(', ')}.` : '';
  return `${FAILURE_REASONS[kind]}${detail}`;
}

/**
 * Envuelve la invocación de la sonda para convertir cualquier rechazo en un
 * error de readiness sanitizado y distinguible de la configuración inválida.
 */
export async function assertStorageReady(
  config: RuntimeConfig,
  storageHealth: StorageHealthPort | StorageHealthProbe,
): Promise<RuntimeStatus> {
  const runtime = new OrdersRuntime(config, storageHealth);
  try {
    return await runtime.assertReady();
  } catch (error) {
    if (
      error instanceof RuntimeConfigurationError ||
      error instanceof StorageReadinessError
    ) {
      throw error;
    }
    throw new StorageReadinessError(
      classifyStorageFailure(error),
      buildPublicReason(error),
    );
  }
}