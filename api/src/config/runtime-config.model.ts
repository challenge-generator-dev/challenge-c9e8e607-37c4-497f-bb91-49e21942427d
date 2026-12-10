/**
 * Contrato de configuración que necesita el proceso para resolver la tabla de
 * órdenes y construir el acceso a DynamoDB. Los valores concretos se obtienen
 * desde el entorno en el loader; este módulo no conoce process.env.
 */
export interface RuntimeConfig {
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
}

export interface RuntimeEnvironment {
  readonly [key: string]: string | undefined;
}

export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';

export const RUNTIME_CONFIG_ENV_KEYS = {
  awsRegion: ['AWS_REGION', 'AWS_DEFAULT_REGION'],
  ordersTableName: [
    'ORDERS_TABLE_NAME',
    'ORDERS_TABLE',
    'DYNAMODB_TABLE_NAME',
    'DYNAMODB_TABLE',
    'TABLE_NAME',
  ],
  dynamoDbEndpoint: [
    'DYNAMODB_ENDPOINT',
    'AWS_ENDPOINT_URL_DYNAMODB',
    'AWS_ENDPOINT_URL',
  ],
} as const;

export type RuntimeConfigKey = keyof RuntimeConfig;
export type RuntimeConfigEnvironmentGroup = keyof typeof RUNTIME_CONFIG_ENV_KEYS;