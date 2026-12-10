// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import { CreateOrderInput } from '../../domain/orders/create-order-input.model';
import {
  calculateOrderTotal,
  Order,
  OrderItem,
} from '../../domain/orders/order.model';

export interface DynamoDbClientLike {
  send(command: unknown): Promise<unknown>;
}

export class OrderValidationError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`El pedido no es válido: ${issues.join(', ')}`);
    this.name = 'OrderValidationError';
    this.issues = [...issues];
  }
}

export class OrderConflictError extends Error {
  readonly orderId: string;

  constructor(orderId: string) {
    super(`El pedido ${orderId} ya existe y no puede sobrescribirse`);
    this.name = 'OrderConflictError';
    this.orderId = orderId;
  }
}

export class OrderStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderStorageError';
  }
}

export {
  OrderConflictError as OrderAlreadyExistsError,
  OrderValidationError as CreateOrderValidationError,
  OrderStorageError as OrderPersistenceError,
};

/**
 * Adaptador de escritura que implementa la creación condicional de pedidos.
 * Recibe el cliente documental ya construido para que las pruebas puedan
 * inyectar un doble que capture el comando sin abrir conexiones reales.
 */
export class DynamoDbOrderCreator {
  private readonly client: DynamoDbClientLike;
  private readonly tableName: string;

  constructor(
    client: DynamoDbClientLike,
    tableNameOrOptions?:
      | string
      | { tableName?: string; ordersTableName?: string },
  ) {
    this.client = client;
    if (typeof tableNameOrOptions === 'string') {
      this.tableName = tableNameOrOptions;
    } else {
      this.tableName =
        tableNameOrOptions?.tableName ??
        tableNameOrOptions?.ordersTableName ??
        'orders';
    }
  }

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }

  private validate(input: CreateOrderInput): string[] {
    throw new Error('TODO(reto): validate');
  }

  private buildOrder(input: CreateOrderInput): Order {
    throw new Error('TODO(reto): buildOrder');
  }
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const name = (error as { name?: unknown }).name;
  const code = (error as { code?: unknown }).code;
  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException'
  );
}

function describeStorageFailure(error: unknown): string {
  if (error && typeof error === 'object') {
    const code = (error as { code?: unknown }).code;
    if (
      typeof code === 'string' &&
      /^[A-Za-z0-9_.-]{1,64}$/.test(code) &&
      !/secret|token|credential|password|key/i.test(code)
    ) {
      return `código=${code}`;
    }
  }
  return 'error del cliente de DynamoDB';
}