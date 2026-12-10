import type { ReactElement } from 'react';
import type { Order } from '../model/order';

export interface OrderDetailsProps {
  order: Order | null;
  isLoading?: boolean;
  isUpdating?: boolean;
  isDeleting?: boolean;
  error?: string | null;
  onClose?: () => void;
  onEdit?: (order: Order) => void;
  onDelete?: (order: Order) => void;
  onRefresh?: () => void;
}

const STATUS_LABELS: Record<Order['status'], string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  CANCELLED: 'Cancelada',
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function OrderDetails({
  order,
  isLoading = false,
  isUpdating = false,
  isDeleting = false,
  error = null,
  onClose,
  onEdit,
  onDelete,
  onRefresh,
}: OrderDetailsProps): ReactElement {
  if (order === null) {
    return (
      <section
        className="order-details order-details--empty"
        aria-labelledby="order-details-title"
      >
        <h2 id="order-details-title">Detalle de la orden</h2>
        <p>
          {isLoading
            ? 'Consultando la orden seleccionada…'
            : 'Selecciona una orden de la tabla para consultar su detalle.'}
        </p>
        {error !== null && (
          <p className="order-details__error" role="alert">
            {error}
          </p>
        )}
      </section>
    );
  }

  const isBusy = isLoading || isUpdating || isDeleting;

  return (
    <section
      className="order-details"
      aria-labelledby="order-details-title"
      aria-busy={isBusy}
    >
      <header className="order-details__header">
        <div>
          <p className="order-details__eyebrow">Orden {order.orderId}</p>
          <h2 id="order-details-title">{order.customerName}</h2>
        </div>

        <div className="order-details__header-actions">
          <span
            className={`order-status order-status--${order.status.toLowerCase()}`}
          >
            {STATUS_LABELS[order.status]}
          </span>
          {onClose !== undefined && (
            <button
              type="button"
              className="button button--ghost"
              onClick={onClose}
              aria-label="Cerrar detalle de la orden"
            >
              Cerrar
            </button>
          )}
        </div>
      </header>

      {error !== null && (
        <p className="order-details__error" role="alert">
          {error}
        </p>
      )}

      {isLoading && (
        <p className="order-details__loading" role="status">
          Actualizando la información de la orden…
        </p>
      )}

      <dl className="order-details__metadata">
        <div>
          <dt>Total</dt>
          <dd>{formatCurrency(order.total)}</dd>
        </div>
        <div>
          <dt>Creada</dt>
          <dd>
            <time dateTime={order.createdAt}>
              {formatDate(order.createdAt)}
            </time>
          </dd>
        </div>
        <div>
          <dt>Última actualización</dt>
          <dd>
            <time dateTime={order.updatedAt}>
              {formatDate(order.updatedAt)}
            </time>
          </dd>
        </div>
      </dl>

      <div className="order-details__items">
        <h3>Líneas de la orden</h3>
        <div className="order-details__table-wrapper">
          <table>
            <caption className="visually-hidden">
              Productos incluidos en la orden {order.orderId}
            </caption>
            <thead>
              <tr>
                <th scope="col">Producto</th>
                <th scope="col">Cantidad</th>
                <th scope="col">Precio unitario</th>
                <th scope="col">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={`${item.productId}-${index}`}>
                  <td>{item.productId}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.unitPrice)}</td>
                  <td>
                    {formatCurrency(item.quantity * item.unitPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <footer className="order-details__actions">
        {onRefresh !== undefined && (
          <button
            type="button"
            className="button button--secondary"
            onClick={onRefresh}
            disabled={isBusy}
          >
            {isLoading ? 'Consultando…' : 'Actualizar'}
          </button>
        )}
        {onEdit !== undefined && (
          <button
            type="button"
            className="button button--secondary"
            onClick={() => onEdit(order)}
            disabled={isBusy}
          >
            {isUpdating ? 'Guardando…' : 'Editar orden'}
          </button>
        )}
        {onDelete !== undefined && (
          <button
            type="button"
            className="button button--danger"
            onClick={() => onDelete(order)}
            disabled={isBusy}
          >
            {isDeleting ? 'Eliminando…' : 'Eliminar orden'}
          </button>
        )}
      </footer>
    </section>
  );
}

export default OrderDetails;