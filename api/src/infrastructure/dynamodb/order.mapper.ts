import type { OrderRecord } from '../../domain/orders/order-record';
import {
  calculateOrderTotal,
  isOrderStatus,
  normalizeMoney,
  Order,
  OrderItem,
  OrderItemData,
  OrderStatus,
} from '../../domain/orders/order.model';

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  return value as UnknownRecord;
}

function optionalText(value: unknown): string | undefined {
  if (value instanceof Date && Number.isFinite(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value !== 'string') {
    return undefined;
  }
  return value.trim().length > 0 ? value : undefined;
}

function requiredText(value: unknown, field: string): string {
  const text = optionalText(value);
  if (text === undefined) {
    throw new TypeError(`El registro de órdenes requiere un campo ${field} válido`);
  }
  return text;
}

function requiredStatus(value: unknown): OrderStatus {
  if (!isOrderStatus(value)) {
    throw new TypeError('El registro de órdenes contiene un estado no soportado');
  }
  return value;
}

function requiredQuantity(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
    throw new TypeError(`El campo ${field} debe ser un entero positivo`);
  }
  return value;
}

function requiredUnitPrice(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new TypeError(`El campo ${field} debe ser un importe válido`);
  }
  return normalizeMoney(value);
}

function resolveTotal(value: unknown, items: OrderItem[]): number {
  if (value === undefined || value === null) {
    return calculateOrderTotal(items);
  }
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new TypeError('El total persistido de la orden no es válido');
  }
  return normalizeMoney(value);
}

export function toOrderItemData(item: OrderItem): OrderItemData {
  return {
    productId: requiredText(item.productId, 'productId'),
    quantity: requiredQuantity(item.quantity, 'quantity'),
    unitPrice: requiredUnitPrice(item.unitPrice, 'unitPrice'),
  };
}

export function toOrderItem(value: unknown, index: number): OrderItem {
  const source = asRecord(value);
  if (!source) {
    throw new TypeError(`El ítem persistido en la posición ${index} no es válido`);
  }

  return new OrderItem(
    requiredText(source.productId, `items[${index}].productId`),
    requiredQuantity(source.quantity, `items[${index}].quantity`),
    requiredUnitPrice(source.unitPrice, `items[${index}].unitPrice`),
  );
}

export function orderToRecord(order: Order): OrderRecord {
  if (!order || !Array.isArray(order.items)) {
    throw new TypeError('La orden de dominio no contiene una colección de ítems válida');
  }

  const items = order.items.map((item) => toOrderItemData(item));
  const record = {
    orderId: requiredText(order.orderId, 'orderId'),
    customerName: requiredText(order.customerName, 'customerName'),
    items,
    status: requiredStatus(order.status),
    total: resolveTotal(order.total, order.items),
    createdAt: requiredText(order.createdAt, 'createdAt'),
    updatedAt: requiredText(order.updatedAt, 'updatedAt'),
  };

  return record as unknown as OrderRecord;
}

export function recordToOrder(record: OrderRecord): Order {
  const source = asRecord(record);
  if (!source) {
    throw new TypeError('El registro persistido de la orden no es válido');
  }
  if (!Array.isArray(source.items)) {
    throw new TypeError('El registro persistido no contiene una colección de ítems');
  }

  const items = source.items.map((item, index) => toOrderItem(item, index));
  const createdAt = requiredText(source.createdAt, 'createdAt');
  const updatedAt = optionalText(source.updatedAt) ?? createdAt;

  return new Order({
    orderId: requiredText(source.orderId, 'orderId'),
    customerName: requiredText(source.customerName, 'customerName'),
    items,
    status: requiredStatus(source.status),
    total: resolveTotal(source.total, items),
    createdAt,
    updatedAt,
  });
}

export const toOrder = recordToOrder;
export const toOrderRecord = orderToRecord;
export const mapOrderToRecord = orderToRecord;
export const mapRecordToOrder = recordToOrder;
export const toDomain = recordToOrder;
export const toPersistence = orderToRecord;

export class OrderMapper {
  static toOrder(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  static toRecord(order: Order): OrderRecord {
    return orderToRecord(order);
  }

  static toDomain(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  static toPersistence(order: Order): OrderRecord {
    return orderToRecord(order);
  }

  toOrder(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  toRecord(order: Order): OrderRecord {
    return orderToRecord(order);
  }

  toDomain(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  toPersistence(order: Order): OrderRecord {
    return orderToRecord(order);
  }
}

export default OrderMapper;