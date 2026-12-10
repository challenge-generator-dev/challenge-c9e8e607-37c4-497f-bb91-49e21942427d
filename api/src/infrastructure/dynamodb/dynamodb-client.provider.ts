import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import type { Provider } from '@nestjs/common';
import { RuntimeConfigValidationError } from '../../config/runtime-config.loader';
import { RuntimeConfig } from '../../config/runtime-config.model';
import { RUNTIME_CONFIG } from '../../config/runtime-config.provider';

export const DYNAMODB_DOCUMENT_CLIENT = 'DYNAMODB_DOCUMENT_CLIENT';
export const DYNAMODB_DOCUMENT_CLIENT_TOKEN = DYNAMODB_DOCUMENT_CLIENT;
export const DYNAMODB_DOC_CLIENT = DYNAMODB_DOCUMENT_CLIENT;
export const DYNAMODB_CLIENT = DYNAMODB_DOCUMENT_CLIENT;
export const DYNAMODB_CLIENT_TOKEN = DYNAMODB_DOCUMENT_CLIENT;

/**
 * Construye un único cliente documental para los adaptadores de persistencia.
 * No se declaran credenciales: en local las aporta el entorno y en AWS las
 * resuelve la cadena estándar del SDK, incluidos roles de ejecución.
 */
export function createDynamoDBDocumentClient(
  config: RuntimeConfig,
): DynamoDBDocumentClient {
  if (!config || typeof config.awsRegion !== 'string') {
    throw new RuntimeConfigValidationError([
      'No se pudo resolver la región para el cliente de DynamoDB',
    ]);
  }

  const region = config.awsRegion.trim();
  if (!region) {
    throw new RuntimeConfigValidationError([
      'La región del cliente de DynamoDB no puede estar vacía',
    ]);
  }

  const clientConfiguration: DynamoDBClientConfig = { region };
  const endpoint = config.dynamoDbEndpoint?.trim();
  if (endpoint) {
    clientConfiguration.endpoint = endpoint;
  }

  const client = new DynamoDBClient(clientConfiguration);

  return DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export const dynamoDBDocumentClientProvider: Provider = {
  provide: DYNAMODB_DOCUMENT_CLIENT,
  useFactory: createDynamoDBDocumentClient,
  inject: [RUNTIME_CONFIG],
};

export const dynamodbDocumentClientProvider = dynamoDBDocumentClientProvider;

export const dynamoDBDocumentClientProviders: Provider[] = [
  dynamoDBDocumentClientProvider,
];

export const dynamoDBClientProvider = dynamoDBDocumentClientProvider;
export const dynamoDbDocumentClientProvider = dynamoDBDocumentClientProvider;
export const dynamoDbClientProvider = dynamoDBDocumentClientProvider;
export const DynamoDBDocumentClientProvider = dynamoDBDocumentClientProvider;
export const DynamoDBClientProvider = dynamoDBDocumentClientProvider;
export const DYNAMODB_CLIENT_PROVIDER = dynamoDBDocumentClientProvider;
export const dynamoDBClientProviders = dynamoDBDocumentClientProviders;
export const dynamoDBProviders = dynamoDBDocumentClientProviders;

export default dynamoDBDocumentClientProvider;