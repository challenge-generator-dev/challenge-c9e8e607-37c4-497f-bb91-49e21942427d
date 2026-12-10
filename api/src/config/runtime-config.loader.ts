import {
  DEFAULT_AWS_REGION,
  DEFAULT_ORDERS_TABLE_NAME,
  RUNTIME_CONFIG_ENV_KEYS,
  RuntimeConfig,
  RuntimeEnvironment,
} from './runtime-config.model';

const AWS_REGION_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
const TABLE_NAME_PATTERN = /^[A-Za-z0-9_.-]{3,255}$/;

export class RuntimeConfigValidationError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`Configuración de ejecución inválida: ${issues.join('; ')}`);
    this.name = 'RuntimeConfigValidationError';
    this.issues = [...issues];
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export { RuntimeConfigValidationError as RuntimeConfigError };

function firstNonBlank(
  environment: RuntimeEnvironment,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    const value = environment[key]?.trim();
    if (value) {
      return value;
    }
  }
  return undefined;
}

function normalizeEndpoint(
  rawValue: string,
  issues: string[],
): string | undefined {
  const value = rawValue.trim().replace(/\/+$/, '');

  try {
    const endpoint = new URL(value);
    if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
      issues.push('El endpoint de DynamoDB debe usar HTTP o HTTPS');
      return undefined;
    }
    if (endpoint.username || endpoint.password) {
      issues.push('El endpoint de DynamoDB no debe contener credenciales');
      return undefined;
    }
    if (endpoint.search || endpoint.hash) {
      issues.push('El endpoint de DynamoDB no debe contener query ni fragmento');
      return undefined;
    }
    return value;
  } catch {
    issues.push(`El endpoint de DynamoDB no es una URL válida: ${rawValue}`);
    return undefined;
  }
}

/**
 * Carga valores de entorno, aplica valores locales seguros y rechaza valores
 * presentes pero inválidos. Las credenciales AWS no se leen aquí: las resuelve
 * la cadena estándar del SDK sin exponerlas en la configuración de la aplicación.
 */
export function loadRuntimeConfig(
  environment: RuntimeEnvironment = process.env,
): RuntimeConfig {
  const issues: string[] = [];

  const configuredRegion = firstNonBlank(
    environment,
    RUNTIME_CONFIG_ENV_KEYS.awsRegion,
  );
  const awsRegion = configuredRegion ?? DEFAULT_AWS_REGION;
  if (!AWS_REGION_PATTERN.test(awsRegion)) {
    issues.push(`La región AWS no tiene un formato válido: ${awsRegion}`);
  }

  const configuredTableName = firstNonBlank(
    environment,
    RUNTIME_CONFIG_ENV_KEYS.ordersTableName,
  );
  const ordersTableName = configuredTableName ?? DEFAULT_ORDERS_TABLE_NAME;
  if (!TABLE_NAME_PATTERN.test(ordersTableName)) {
    issues.push(
      `El nombre de la tabla de órdenes no es válido: ${ordersTableName}`,
    );
  }

  const configuredEndpoint = firstNonBlank(
    environment,
    RUNTIME_CONFIG_ENV_KEYS.dynamoDbEndpoint,
  );
  const dynamoDbEndpoint = configuredEndpoint
    ? normalizeEndpoint(configuredEndpoint, issues)
    : undefined;

  if (issues.length > 0) {
    throw new RuntimeConfigValidationError(issues);
  }

  return Object.freeze({
    awsRegion,
    ordersTableName,
    ...(dynamoDbEndpoint ? { dynamoDbEndpoint } : {}),
  });
}

export const readRuntimeConfig = loadRuntimeConfig;
export const parseRuntimeConfig = loadRuntimeConfig;