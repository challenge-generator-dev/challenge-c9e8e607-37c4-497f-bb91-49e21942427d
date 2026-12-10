export const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  CANCELLED: 'Cancelada',
};

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.productId === 'string' &&
    typeof candidate.quantity === 'number' &&
    Number.isFinite(candidate.quantity) &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice)
  );
}

export function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.orderId === 'string' &&
    typeof candidate.customerName === 'string' &&
    Array.isArray(candidate.items) &&
    candidate.items.every(isOrderItem) &&
    isOrderStatus(candidate.status) &&
    typeof candidate.total === 'number' &&
    Number.isFinite(candidate.total) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

export function calculateOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce(
    (accumulator, item) => accumulator + item.quantity * item.unitPrice,
    0,
  );

  return Math.round((total + Number.EPSILON) * 100) / 100;
}

export function canEditOrder(order: Order): boolean {
  return order.status !== 'CANCELLED';
}