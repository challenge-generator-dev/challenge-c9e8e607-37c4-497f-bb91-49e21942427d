// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ScanCommand } from '@aws-sdk/lib-dynamodb';
import {
  calculateOrderTotal,
  isOrderStatus,
  Order,
  OrderItem,
} from '../../domain/orders/order.model';

export interface DynamoDbClientLike {
  send(command: unknown): Promise<unknown>;
}

export class OrderStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderStorageError';
  }
}

export { OrderStorageError as OrderReadStorageError };

interface ScanPage {
  Items?: unknown;
  LastEvaluatedKey?: unknown;
}

/**
 * Adaptador de lectura que recorre todas las páginas de la tabla y recién
 * resuelve cuando el listado completo fue recuperado. Si una página falla, el
 * error se propaga y nunca se devuelve una lista parcial exitosa.
 */
export class DynamoDbOrderReader {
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

  async list(): Promise<Order[]> {
    throw new Error('TODO(reto): list');
  }

  private readContinuationToken(value: unknown): Record<string, unknown> | undefined {
    throw new Error('TODO(reto): readContinuationToken');
  }

  private toOrder(record: unknown): Order {
    if (record instanceof Order) {
      return new Order(record);
    }
    if (!record || typeof record !== 'object') {
      throw new OrderStorageError('Registro de pedido inválido en DynamoDB');
    }

    const data = record as Record<string, unknown>;
    const rawItems = Array.isArray(data.items) ? data.items : [];
    const items = rawItems.map((rawItem) => this.toOrderItem(rawItem));
    const createdAt =
      typeof data.createdAt === 'string' ? data.createdAt : '';
    const status = isOrderStatus(data.status) ? data.status : 'PENDING';
    const total =
      typeof data.total === 'number' && Number.isFinite(data.total)
        ? data.total
        : calculateOrderTotal(items);

    return new Order({
      orderId: typeof data.orderId === 'string' ? data.orderId : '',
      customerName:
        typeof data.customerName === 'string' ? data.customerName : '',
      items,
      status,
      total,
      createdAt,
      updatedAt:
        typeof data.updatedAt === 'string' ? data.updatedAt : createdAt,
    });
  }

  private toOrderItem(record: unknown): OrderItem {
    if (record instanceof OrderItem) {
      return new OrderItem(record);
    }
    const data =
      record && typeof record === 'object'
        ? (record as Record<string, unknown>)
        : {};

    return new OrderItem({
      productId: typeof data.productId === 'string' ? data.productId : '',
      quantity: Number(data.quantity),
      unitPrice: Number(data.unitPrice),
    });
  }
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