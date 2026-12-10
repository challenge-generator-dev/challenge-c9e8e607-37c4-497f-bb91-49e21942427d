import {
  Order,
  OrderItem,
  isOrderStatus,
  normalizeMoney,
  OrderStatus,
} from './order.model';
import { OrderItemInput } from './order-item-input.model';

/** Forma de cada ítem tal como se almacena en el atributo items de DynamoDB. */
export interface OrderItemRecord {
  productId: string;
  quantity: number;
  unitPrice: number;
}

/**
 * Representación persistida del pedido. La clave de partición es orderId y el
 * resto de atributos se guarda con los mismos nombres que expone el contrato
 * público para que el mapeo sea reversible y auditable.
 */
export interface OrderRecord {
  orderId: string;
  customerName: string;
  items: OrderItemRecord[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  updatedAt: string;
}

/** Alias explícito para los adaptadores que nombran el registro por su origen. */
export type DynamoDbOrderRecord = OrderRecord;

function toOrderItemRecord(item: OrderItem | OrderItemInput): OrderItemRecord {
  if (!item || typeof item.productId !== 'string' || item.productId.trim().length === 0) {
    throw new TypeError('El ítem persistido requiere un productId válido');
  }
  if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
    throw new RangeError('La cantidad persistida debe ser un entero positivo');
  }
  if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
    throw new RangeError('El precio unitario persistido debe ser válido');
  }

  return {
    productId: item.productId.trim(),
    quantity: item.quantity,
    unitPrice: normalizeMoney(item.unitPrice),
  };
}

/** Convierte el agregado de dominio en el registro que se escribe en la tabla. */
export function toOrderRecord(order: Order): OrderRecord {
  if (!order || typeof order.orderId !== 'string' || order.orderId.trim().length === 0) {
    throw new TypeError('La orden debe tener un orderId para poder persistirse');
  }
  if (typeof order.customerName !== 'string' || order.customerName.trim().length === 0) {
    throw new TypeError('La orden debe tener un cliente para poder persistirse');
  }
  if (!isOrderStatus(order.status)) {
    throw new TypeError('La orden debe tener un estado válido para persistirse');
  }
  if (!Array.isArray(order.items)) {
    throw new TypeError('La orden debe contener una colección de ítems');
  }

  return {
    orderId: order.orderId.trim(),
    customerName: order.customerName.trim(),
    items: order.items.map((item) => toOrderItemRecord(item)),
    status: order.status,
    total: normalizeMoney(order.total),
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

/** Reconstruye el agregado de dominio a partir del registro leído. */
export function fromOrderRecord(record: OrderRecord): Order {
  if (!isOrderRecord(record)) {
    throw new TypeError('El registro de DynamoDB no tiene la forma de una orden');
  }

  return new Order({
    orderId: record.orderId,
    customerName: record.customerName,
    items: record.items.map((item) => new OrderItem(toOrderItemRecord(item))),
    status: record.status,
    total: normalizeMoney(record.total),
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  });
}

function isOrderItemRecord(value: unknown): value is OrderItemRecord {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.productId === 'string' &&
    record.productId.trim().length > 0 &&
    typeof record.quantity === 'number' &&
    Number.isInteger(record.quantity) &&
    record.quantity > 0 &&
    typeof record.unitPrice === 'number' &&
    Number.isFinite(record.unitPrice) &&
    record.unitPrice >= 0
  );
}

/**
 * Guardián estructural usado por lectores y mappers para rechazar registros
 * incompletos antes de convertirlos en objetos de dominio.
 */
export function isOrderRecord(value: unknown): value is OrderRecord {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.orderId === 'string' &&
    record.orderId.trim().length > 0 &&
    typeof record.customerName === 'string' &&
    record.customerName.trim().length > 0 &&
    Array.isArray(record.items) &&
    record.items.every((item) => isOrderItemRecord(item)) &&
    isOrderStatus(record.status) &&
    typeof record.total === 'number' &&
    Number.isFinite(record.total) &&
    typeof record.createdAt === 'string' &&
    record.createdAt.length > 0 &&
    typeof record.updatedAt === 'string' &&
    record.updatedAt.length > 0
  );
}

export const mapOrderToRecord = toOrderRecord;
export const mapRecordToOrder = fromOrderRecord;