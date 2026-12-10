import type { OrderStatus } from '../model/order';

export interface OrderStatusBadgeProps {
  readonly status: OrderStatus | string;
  readonly className?: string;
}

const STATUS_LABELS: Readonly<Record<string, string>> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  CANCELLED: 'Cancelada',
};

const STATUS_CLASS_NAMES: Readonly<Record<string, string>> = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
};

function normalizeStatus(status: OrderStatus | string): string {
  return String(status).trim().toUpperCase();
}

export function OrderStatusBadge({
  status,
  className,
}: OrderStatusBadgeProps) {
  const normalizedStatus = normalizeStatus(status);
  const label = STATUS_LABELS[normalizedStatus] ?? normalizedStatus;
  const statusClassName =
    STATUS_CLASS_NAMES[normalizedStatus] ?? 'unknown';
  const classes = [
    'order-status-badge',
    `order-status-badge--${statusClassName}`,
    className,
  ]
    .filter((value): value is string => Boolean(value))
    .join(' ');

  return (
    <span
      className={classes}
      data-status={normalizedStatus}
      role="status"
      aria-label={`Estado de la orden: ${label}`}
    >
      {label}
    </span>
  );
}

export default OrderStatusBadge;