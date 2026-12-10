import { OrderItem } from './order.model';

/**
 * Datos de entrada de una línea de pedido. El modelo se mantiene libre de
 * dependencias de transporte para poder reutilizarse en HTTP y en aplicación.
 */
export interface OrderItemInputData {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export class OrderItemInput implements OrderItemInputData {
  public productId: string;
  public quantity: number;
  public unitPrice: number;

  constructor(data: OrderItemInputData);
  constructor(productId: string, quantity: number, unitPrice: number);
  constructor(
    dataOrProductId: OrderItemInputData | string,
    quantity?: number,
    unitPrice?: number,
  ) {
    if (typeof dataOrProductId === 'string') {
      this.productId = dataOrProductId;
      this.quantity = quantity ?? 0;
      this.unitPrice = unitPrice ?? 0;
      return;
    }

    this.productId = dataOrProductId.productId;
    this.quantity = dataOrProductId.quantity;
    this.unitPrice = dataOrProductId.unitPrice;
  }
}

export function isOrderItemInput(value: unknown): value is OrderItemInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const quantity = candidate.quantity;
  const unitPrice = candidate.unitPrice;

  return (
    typeof candidate.productId === 'string' &&
    candidate.productId.trim().length > 0 &&
    typeof quantity === 'number' &&
    Number.isInteger(quantity) &&
    quantity > 0 &&
    typeof unitPrice === 'number' &&
    Number.isFinite(unitPrice) &&
    unitPrice >= 0
  );
}

export function toOrderItem(input: OrderItemInput): OrderItem {
  return new OrderItem({
    productId: input.productId.trim(),
    quantity: input.quantity,
    unitPrice: input.unitPrice,
  });
}