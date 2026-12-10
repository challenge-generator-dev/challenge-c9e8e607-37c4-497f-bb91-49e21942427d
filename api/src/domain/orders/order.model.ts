export const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export const ORDER_STATUS = OrderStatus;

export interface OrderItemData {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderData {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Los modelos conservan únicamente datos públicos para que los mappers puedan
 * trabajar con objetos literales o con instancias sin acoplarse al transporte.
 */
export class OrderItem {
  public productId: string;
  public quantity: number;
  public unitPrice: number;

  constructor(data: OrderItemData);
  constructor(productId: string, quantity: number, unitPrice: number);
  constructor(
    dataOrProductId: OrderItemData | string,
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

export class Order {
  public orderId: string;
  public customerName: string;
  public items: OrderItem[];
  public status: OrderStatus;
  public total: number;
  public createdAt: string;
  public updatedAt: string;

  constructor(data: OrderData);
  constructor(
    orderId: string,
    customerName: string,
    items: OrderItem[],
    status: OrderStatus,
    total: number,
    createdAt: string,
    updatedAt: string,
  );
  constructor(
    dataOrOrderId: OrderData | string,
    customerName?: string,
    items: OrderItem[] = [],
    status: OrderStatus = ORDER_STATUSES[0],
    total = 0,
    createdAt?: string,
    updatedAt?: string,
  ) {
    if (typeof dataOrOrderId !== 'string') {
      this.orderId = dataOrOrderId.orderId;
      this.customerName = dataOrOrderId.customerName;
      this.items = [...dataOrOrderId.items];
      this.status = dataOrOrderId.status;
      this.total = dataOrOrderId.total;
      this.createdAt = dataOrOrderId.createdAt;
      this.updatedAt = dataOrOrderId.updatedAt;
      return;
    }

    this.orderId = dataOrOrderId;
    this.customerName = customerName ?? '';
    this.items = items;
    this.status = status;
    this.total = total;
    this.createdAt = createdAt ?? '';
    this.updatedAt = updatedAt ?? this.createdAt;
  }
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function normalizeMoney(value: number): number {
  if (!Number.isFinite(value)) {
    throw new RangeError('El importe debe ser un número finito');
  }
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateOrderTotal(
  items: ReadonlyArray<Pick<OrderItem, 'quantity' | 'unitPrice'>>,
): number {
  const total = items.reduce((accumulator, item) => {
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new RangeError('La cantidad de cada ítem debe ser un entero positivo');
    }
    if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      throw new RangeError('El precio unitario de cada ítem debe ser válido');
    }
    return accumulator + item.quantity * item.unitPrice;
  }, 0);

  return normalizeMoney(total);
}