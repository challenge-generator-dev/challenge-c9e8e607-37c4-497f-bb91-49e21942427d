import {
  OrderItemInput,
  isOrderItemInput,
} from './order-item-input.model';

/**
 * Contrato de entrada para registrar una orden. Los identificadores, las
 * fechas y el estado inicial los asigna el caso de uso, nunca el cliente.
 */
export interface CreateOrderInputData {
  customerName: string;
  items: OrderItemInput[];
}

export class CreateOrderInput implements CreateOrderInputData {
  public customerName: string;
  public items: OrderItemInput[];

  constructor(data: CreateOrderInputData);
  constructor(customerName: string, items?: OrderItemInput[]);
  constructor(
    dataOrCustomerName: CreateOrderInputData | string,
    items: OrderItemInput[] = [],
  ) {
    if (typeof dataOrCustomerName === 'string') {
      this.customerName = dataOrCustomerName;
      this.items = [...items];
      return;
    }

    this.customerName = dataOrCustomerName.customerName;
    this.items = [...dataOrCustomerName.items];
  }
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.customerName === 'string' &&
    candidate.customerName.trim().length > 0 &&
    Array.isArray(candidate.items) &&
    candidate.items.length > 0 &&
    candidate.items.every((item) => isOrderItemInput(item))
  );
}