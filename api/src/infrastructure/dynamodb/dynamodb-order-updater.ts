import { UpdateCommand } from '@aws-sdk/lib-dynamodb';
import type { OrderUpdaterPort } from '../../application/ports/order-updater.port';
import type { UpdateOrderInput } from '../../domain/orders/update-order-input.model';
import {
  Order,
  OrderItem,
  calculateOrderTotal,
  isOrderStatus,
  normalizeMoney,
} from '../../domain/orders/order.model';
import { OrderNotFoundError } from '../../domain/orders/orders.errors';

export interface DynamoDbOrderUpdaterClient {
  send(command: unknown): Promise<unknown>;
}

export interface DynamoDbOrderUpdaterOptions {
  tableName?: string;
  ordersTableName?: string;
  now?: () => Date;
}

const CONDITIONAL_ORDER_EXISTS = 'attribute_exists(#orderId)';

export class DynamoDbOrderUpdater implements OrderUpdaterPort {
  private readonly client: DynamoDbOrderUpdaterClient;
  private readonly tableName: string;
  private readonly now: () => Date;

  constructor(
    client: DynamoDbOrderUpdaterClient,
    tableNameOrOptions?: string | DynamoDbOrderUpdaterOptions,
  ) {
    if (!client || typeof client.send !== 'function') {
      throw new TypeError('Se requiere un cliente de DynamoDB con operación send');
    }

    this.client = client;

    if (typeof tableNameOrOptions === 'string') {
      this.tableName = resolveTableName(tableNameOrOptions);
      this.now = () => new Date();
      return;
    }

    this.tableName = resolveTableName(
      tableNameOrOptions?.tableName ?? tableNameOrOptions?.ordersTableName,
    );
    this.now =
      typeof tableNameOrOptions?.now === 'function'
        ? tableNameOrOptions.now
        : () => new Date();
  }

  async update(id: string, input: UpdateOrderInput): Promise<Order> {
    const orderId = typeof id === 'string' ? id.trim() : '';
    if (!orderId) {
      throw new OrderNotFoundError(id);
    }
    if (!input || typeof input !== 'object') {
      throw new TypeError('Los datos de actualización son obligatorios');
    }

    const attributeNames: Record<string, string> = {
      '#orderId': 'orderId',
      '#updatedAt': 'updatedAt',
    };
    const attributeValues: Record<string, unknown> = {
      ':updatedAt': this.now().toISOString(),
    };
    const assignments: string[] = ['#updatedAt = :updatedAt'];

    if (input.customerName !== undefined) {
      const customerName = normalizeCustomerName(input.customerName);
      attributeNames['#customerName'] = 'customerName';
      attributeValues[':customerName'] = customerName;
      assignments.push('#customerName = :customerName');
    }

    if (input.items !== undefined) {
      const items = normalizeInputItems(input.items);
      attributeNames['#items'] = 'items';
      attributeNames['#total'] = 'total';
      attributeValues[':items'] = items;
      attributeValues[':total'] = calculateOrderTotal(items);
      assignments.push('#items = :items');
      assignments.push('#total = :total');
    }

    if (input.status !== undefined) {
      if (!isOrderStatus(input.status)) {
        throw new RangeError('El estado de la orden no es válido');
      }
      attributeNames['#status'] = 'status';
      attributeValues[':status'] = input.status;
      assignments.push('#status = :status');
    }

    let response: unknown;
    try {
      response = await this.client.send(
        new UpdateCommand({
          TableName: this.tableName,
          Key: { orderId },
          UpdateExpression: `SET ${assignments.join(', ')}`,
          ConditionExpression: CONDITIONAL_ORDER_EXISTS,
          ExpressionAttributeNames: attributeNames,
          ExpressionAttributeValues: attributeValues,
          ReturnValues: 'ALL_NEW',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFoundError(orderId);
      }
      throw error;
    }

    const attributes = readReturnedAttributes(response);
    if (!attributes) {
      throw new Error('DynamoDB no devolvió la orden actualizada');
    }

    return mapOrder(attributes);
  }
}

function resolveTableName(candidate?: string): string {
  if (typeof candidate === 'string' && candidate.trim().length > 0) {
    return candidate.trim();
  }

  const configuredTableName = process.env.ORDERS_TABLE_NAME;
  if (typeof configuredTableName === 'string' && configuredTableName.trim().length > 0) {
    return configuredTableName.trim();
  }

  return 'orders';
}

function normalizeCustomerName(value: unknown): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new RangeError('El nombre del cliente es obligatorio');
  }
  return value.trim();
}

function normalizeInputItems(value: unknown): OrderItem[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new RangeError('La orden debe contener al menos un ítem');
  }

  return value.map((rawItem, index) => normalizeItem(rawItem, index, 'ítem'));
}

function normalizeItem(value: unknown, index: number, label: string): OrderItem {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new RangeError(`El ${label} ${index + 1} no es válido`);
  }

  const record = value as Record<string, unknown>;
  if (typeof record.productId !== 'string' || record.productId.trim().length === 0) {
    throw new RangeError(`El productId del ${label} ${index + 1} es obligatorio`);
  }
  if (
    typeof record.quantity !== 'number' ||
    !Number.isInteger(record.quantity) ||
    record.quantity <= 0
  ) {
    throw new RangeError(`La cantidad del ${label} ${index + 1} debe ser positiva`);
  }
  if (
    typeof record.unitPrice !== 'number' ||
    !Number.isFinite(record.unitPrice) ||
    record.unitPrice < 0
  ) {
    throw new RangeError(`El precio del ${label} ${index + 1} no es válido`);
  }

  return new OrderItem({
    productId: record.productId,
    quantity: record.quantity,
    unitPrice: normalizeMoney(record.unitPrice),
  });
}

function readReturnedAttributes(
  response: unknown,
): Record<string, unknown> | undefined {
  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    return undefined;
  }

  const attributes = (response as { Attributes?: unknown }).Attributes;
  if (!attributes || typeof attributes !== 'object' || Array.isArray(attributes)) {
    return undefined;
  }

  return attributes as Record<string, unknown>;
}

function mapOrder(attributes: Record<string, unknown>): Order {
  const orderId = requiredString(attributes.orderId, 'orderId');
  const customerName = requiredString(attributes.customerName, 'customerName');
  const createdAt = requiredString(attributes.createdAt, 'createdAt');
  const updatedAt = requiredString(attributes.updatedAt, 'updatedAt');

  if (!isOrderStatus(attributes.status)) {
    throw new Error('El estado persistido de la orden no es válido');
  }

  const items = readPersistedItems(attributes.items);
  const total =
    typeof attributes.total === 'number' && Number.isFinite(attributes.total)
      ? normalizeMoney(attributes.total)
      : calculateOrderTotal(items);

  return new Order({
    orderId,
    customerName,
    items,
    status: attributes.status,
    total,
    createdAt,
    updatedAt,
  });
}

function readPersistedItems(value: unknown): OrderItem[] {
  if (!Array.isArray(value)) {
    throw new Error('Los ítems persistidos de la orden no son válidos');
  }
  return value.map((item, index) => normalizeItem(item, index, 'ítem persistido'));
}

function requiredString(value: unknown, fieldName: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`El atributo persistido ${fieldName} no es válido`);
  }
  return value;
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