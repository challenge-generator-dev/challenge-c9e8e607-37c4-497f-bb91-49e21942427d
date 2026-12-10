import { isOrderStatus } from './order.model';
import type { OrderStatus } from './order.model';
import {
  OrderItemInput,
  isOrderItemInput,
} from './order-item-input.model';

/**
 * Cambios permitidos sobre una orden existente. Todas las propiedades son
 * opcionales para representar actualizaciones parciales sin crear un pedido.
 */
export interface UpdateOrderInputData {
  customerName?: string;
  items?: OrderItemInput[];
  status?: OrderStatus;
}

export class UpdateOrderInput implements UpdateOrderInputData {
  public customerName?: string;
  public items?: OrderItemInput[];
  public status?: OrderStatus;

  constructor(data: UpdateOrderInputData = {}) {
    if (data.customerName !== undefined) {
      this.customerName = data.customerName;
    }
    if (data.items !== undefined) {
      this.items = [...data.items];
    }
    if (data.status !== undefined) {
      this.status = data.status;
    }
  }
}

export function hasOrderUpdates(input: UpdateOrderInput): boolean {
  return (
    input.customerName !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (Object.keys(candidate).length === 0) {
    return false;
  }

  if (
    candidate.customerName !== undefined &&
    (typeof candidate.customerName !== 'string' ||
      candidate.customerName.trim().length === 0)
  ) {
    return false;
  }

  if (
    candidate.items !== undefined &&
    (!Array.isArray(candidate.items) ||
      candidate.items.length === 0 ||
      !candidate.items.every((item) => isOrderItemInput(item)))
  ) {
    return false;
  }

  return (
    candidate.status === undefined || isOrderStatus(candidate.status)
  );
}