import {
  DescribeTableCommand,
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';

import { StorageHealthPort } from '../../application/ports/storage-health.port';
import { DynamoDbOrdersRepository } from './dynamodb-orders.repository';

/** Contrato mínimo del cliente documental que necesita la sonda. */
export interface DynamoDbClientLike {
  send(command: unknown): Promise<unknown>;
}

export interface DynamoDbStorageHealthOptions {
  tableName?: string;
  client?: DynamoDbClientLike;
  timeoutMs?: number;
}

export type StorageCheckStatus = 'UP' | 'DOWN';

/** Resultado compatible con RuntimeCheck: la sonda nunca lanza al runtime. */
export interface DynamoDbStorageHealthResult {
  name: string;
  status: StorageCheckStatus;
  detail: string;
  latencyMs: number;
}

type FailureKind = 'ACCESS' | 'CONNECTIVITY' | 'NOT_FOUND' | 'UNKNOWN';

const STORAGE_CHECK_NAME = 'dynamodb';
const DEFAULT_TIMEOUT_MS = 1500;
const MIN_TIMEOUT_MS = 100;
const MAX_TIMEOUT_MS = 10_000;

const ACCESS_ERROR_NAMES = new Set([
  'AccessDeniedException',
  'UnauthorizedException',
  'UnrecognizedClientException',
  'InvalidSignatureException',
  'MissingAuthenticationTokenException',
  'ExpiredTokenException',
  'CredentialsProviderError',
]);

const CONNECTIVITY_ERROR_NAMES = new Set([
  'StorageHealthTimeout',
  'TimeoutError',
  'RequestTimeout',
  'RequestTimeoutException',
  'NetworkingError',
  'ECONNREFUSED',
  'ECONNRESET',
  'ENOTFOUND',
  'EAI_AGAIN',
  'ETIMEDOUT',
  'EPIPE',
]);

/**
 * Adapta el puerto de salud del almacenamiento a una comprobación real de
 * DynamoDB mediante DescribeTable. El fallo se devuelve como estado DOWN en
 * lugar de propagarse, de modo que el runtime pueda componer el readiness.
 */
export class DynamoDbStorageHealth implements StorageHealthPort {
  readonly tableName: string;
  private readonly client?: DynamoDbClientLike;
  private readonly timeoutMs: number;
  private readonly configurationIssue?: string;

  constructor(
    ordersRepository: DynamoDbOrdersRepository,
    options: DynamoDbStorageHealthOptions = {},
  ) {
    this.tableName =
      normalizeText(options.tableName) ??
      resolveRepositoryTableName(ordersRepository) ??
      readEnvironment('ORDERS_TABLE_NAME') ??
      '';
    this.timeoutMs = normalizeTimeout(options.timeoutMs);

    const sharedClient =
      options.client ?? resolveRepositoryClient(ordersRepository);
    if (sharedClient) {
      this.client = sharedClient;
      return;
    }

    const region =
      readEnvironment('AWS_REGION') ?? readEnvironment('AWS_DEFAULT_REGION');
    if (!region) {
      this.configurationIssue =
        'AWS_REGION no está configurada para la sonda de DynamoDB.';
      return;
    }
    this.client = buildDedicatedClient(region);
  }

  async check(): Promise<DynamoDbStorageHealthResult> {
    const startedAt = Date.now();

    if (!this.tableName) {
      return downResult(
        'ORDERS_TABLE_NAME no está configurada para la sonda de DynamoDB.',
        startedAt,
      );
    }
    if (!this.client) {
      return downResult(
        this.configurationIssue ??
          'No hay un cliente de DynamoDB disponible para la sonda.',
        startedAt,
      );
    }

    try {
      const response = await sendWithTimeout(
        this.client,
        new DescribeTableCommand({ TableName: this.tableName }),
        this.timeoutMs,
      );
      return this.interpretDescription(response, startedAt);
    } catch (error) {
      return downResult(this.describeFailure(error), startedAt);
    }
  }

  private interpretDescription(
    response: unknown,
    startedAt: number,
  ): DynamoDbStorageHealthResult {
    const latencyMs = elapsedSince(startedAt);
    const table = extractTableDescription(response);

    if (!table) {
      return {
        name: STORAGE_CHECK_NAME,
        status: 'DOWN',
        detail: 'DynamoDB respondió sin describir la tabla configurada.',
        latencyMs,
      };
    }

    const tableStatus =
      typeof table.TableStatus === 'string' ? table.TableStatus : 'UNKNOWN';

    if (tableStatus !== 'ACTIVE') {
      return {
        name: STORAGE_CHECK_NAME,
        status: 'DOWN',
        detail: `La tabla "${this.tableName}" está en estado ${tableStatus}; todavía no acepta tráfico.`,
        latencyMs,
      };
    }

    return {
      name: STORAGE_CHECK_NAME,
      status: 'UP',
      detail: `La tabla "${this.tableName}" está activa y accesible en DynamoDB.`,
      latencyMs,
    };
  }

  private describeFailure(error: unknown): string {
    const failure = classifyFailure(error);
    switch (failure.kind) {
      case 'ACCESS':
        return 'DynamoDB rechazó la sonda por credenciales inválidas o falta de permisos para describir la tabla.';
      case 'CONNECTIVITY':
        return `No fue posible conectar con DynamoDB dentro de ${this.timeoutMs} ms; revisa red, endpoint y credenciales del entorno.`;
      case 'NOT_FOUND':
        return `La tabla "${this.tableName}" no existe en la región configurada.`;
      default:
        return failure.errorName
          ? `DynamoDB devolvió un error inesperado durante la sonda (${failure.errorName}).`
          : 'DynamoDB no respondió correctamente a la sonda de salud.';
    }
  }
}

function downResult(
  detail: string,
  startedAt: number,
): DynamoDbStorageHealthResult {
  return {
    name: STORAGE_CHECK_NAME,
    status: 'DOWN',
    detail,
    latencyMs: elapsedSince(startedAt),
  };
}

function elapsedSince(startedAt: number): number {
  return Math.max(0, Date.now() - startedAt);
}

function normalizeText(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function readEnvironment(key: string): string | undefined {
  return normalizeText(process.env[key]);
}

function normalizeTimeout(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return DEFAULT_TIMEOUT_MS;
  }
  return Math.min(MAX_TIMEOUT_MS, Math.max(MIN_TIMEOUT_MS, Math.round(value)));
}

function isClientLike(value: unknown): value is DynamoDbClientLike {
  return (
    Boolean(value) &&
    typeof (value as { send?: unknown }).send === 'function'
  );
}

/**
 * Reutiliza el cliente del repositorio cuando lo expone; si no, la sonda crea
 * uno dedicado con la cadena estándar de credenciales de AWS.
 */
function resolveRepositoryClient(
  repository: DynamoDbOrdersRepository,
): DynamoDbClientLike | undefined {
  if (!repository || typeof repository !== 'object') {
    return undefined;
  }
  const candidate = repository as unknown as {
    send?: unknown;
    getClient?: unknown;
  };

  if (typeof candidate.send === 'function') {
    const send = candidate.send as (command: unknown) => Promise<unknown>;
    return { send: (command: unknown) => send.call(repository, command) };
  }

  if (typeof candidate.getClient === 'function') {
    const getClient = candidate.getClient as () => unknown;
    const client = getClient.call(repository);
    if (isClientLike(client)) {
      return client;
    }
  }
  return undefined;
}

function resolveRepositoryTableName(
  repository: DynamoDbOrdersRepository,
): string | undefined {
  if (!repository || typeof repository !== 'object') {
    return undefined;
  }
  const candidate = repository as unknown as {
    tableName?: unknown;
    getTableName?: unknown;
  };

  const direct = normalizeText(candidate.tableName);
  if (direct) {
    return direct;
  }
  if (typeof candidate.getTableName === 'function') {
    const getTableName = candidate.getTableName as () => unknown;
    return normalizeText(getTableName.call(repository));
  }
  return undefined;
}

function buildDedicatedClient(region: string): DynamoDbClientLike {
  const configuration: DynamoDBClientConfig = { region };
  const endpoint = readEnvironment('DYNAMODB_ENDPOINT');
  if (endpoint) {
    configuration.endpoint = endpoint;
  }
  return new DynamoDBClient(configuration);
}

async function sendWithTimeout(
  client: DynamoDbClientLike,
  command: DescribeTableCommand,
  timeoutMs: number,
): Promise<unknown> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const error = new Error('La sonda de DynamoDB agotó su tiempo de espera');
      error.name = 'StorageHealthTimeout';
      reject(error);
    }, timeoutMs);
    timer.unref?.();
  });

  try {
    return await Promise.race([client.send(command), timeout]);
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

function extractTableDescription(
  response: unknown,
): { TableStatus?: unknown } | undefined {
  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    return undefined;
  }
  const table = (response as { Table?: unknown }).Table;
  if (!table || typeof table !== 'object' || Array.isArray(table)) {
    return undefined;
  }
  return table as { TableStatus?: unknown };
}

function readErrorName(error: unknown): string {
  if (!error || typeof error !== 'object') {
    return typeof error === 'string' ? error : '';
  }
  const candidate = error as {
    name?: unknown;
    code?: unknown;
    __type?: unknown;
  };
  for (const value of [candidate.name, candidate.code, candidate.__type]) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return '';
}

function readStatusCode(error: unknown): number | undefined {
  if (!error || typeof error !== 'object') {
    return undefined;
  }
  const metadata = (error as { $metadata?: unknown }).$metadata;
  if (!metadata || typeof metadata !== 'object') {
    return undefined;
  }
  const statusCode = (metadata as { httpStatusCode?: unknown }).httpStatusCode;
  return typeof statusCode === 'number' ? statusCode : undefined;
}

function classifyFailure(error: unknown): {
  kind: FailureKind;
  errorName: string;
} {
  const errorName = readErrorName(error);
  const statusCode = readStatusCode(error);

  if (
    ACCESS_ERROR_NAMES.has(errorName) ||
    statusCode === 401 ||
    statusCode === 403
  ) {
    return { kind: 'ACCESS', errorName };
  }
  if (errorName === 'ResourceNotFoundException' || statusCode === 404) {
    return { kind: 'NOT_FOUND', errorName };
  }
  if (CONNECTIVITY_ERROR_NAMES.has(errorName)) {
    return { kind: 'CONNECTIVITY', errorName };
  }
  return { kind: 'UNKNOWN', errorName };
}

export { DynamoDbStorageHealth as DynamoDbStorageHealthAdapter };