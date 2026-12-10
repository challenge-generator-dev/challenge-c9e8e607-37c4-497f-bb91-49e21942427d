import type { Order } from '../model/order';
import { OrderStatusBadge } from './OrderStatusBadge';

export type OrderActionCallback = (...args: any[]) => unknown;

export interface OrdersTableProps {
  readonly orders?: readonly Order[];
  readonly items?: readonly Order[];
  readonly isLoading?: boolean;
  readonly loading?: boolean;
  readonly error?: string | null;
  readonly emptyMessage?: string;
  readonly selectedOrderId?: string | null;
  readonly deletingOrderId?: string | null;
  readonly isDeleting?: boolean;
  readonly pendingDeleteOrderId?: string | null;
  readonly isActionInProgress?: boolean;
  readonly actionError?: string | null;
  readonly onView?: OrderActionCallback;
  readonly onViewOrder?: OrderActionCallback;
  readonly onViewDetails?: OrderActionCallback;
  readonly onSelect?: OrderActionCallback;
  readonly onEdit?: OrderActionCallback;
  readonly onEditOrder?: OrderActionCallback;
  readonly onDelete?: OrderActionCallback;
  readonly onDeleteOrder?: OrderActionCallback;
  readonly onRemove?: OrderActionCallback;
  readonly onConfirmDelete?: OrderActionCallback;
  readonly onCancelDelete?: () => void;
  readonly formatTotal?: (value: number, order: Order) => string;
  readonly caption?: string;
  readonly className?: string;
}

function formatCurrency(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0;

  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeValue);
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value || 'Sin fecha';
  }

  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function countUnits(order: Order): number {
  return order.items.reduce(
    (total, item) => total + (Number.isFinite(item.quantity) ? item.quantity : 0),
    0,
  );
}

export function OrdersTable({
  orders,
  items,
  isLoading = false,
  loading = false,
  error = null,
  emptyMessage = 'Todavía no hay órdenes registradas.',
  selectedOrderId = null,
  deletingOrderId = null,
  isDeleting = false,
  pendingDeleteOrderId = null,
  isActionInProgress = false,
  actionError = null,
  onView,
  onViewOrder,
  onViewDetails,
  onSelect,
  onEdit,
  onEditOrder,
  onDelete,
  onDeleteOrder,
  onRemove,
  onConfirmDelete,
  onCancelDelete,
  formatTotal,
  caption = 'Listado de órdenes',
  className,
}: OrdersTableProps) {
  const orderList = orders ?? items ?? [];
  const showLoading = isLoading || loading;
  const viewHandler = onView ?? onViewOrder ?? onViewDetails ?? onSelect;
  const editHandler = onEdit ?? onEditOrder;
  const deleteHandler = onDelete ?? onDeleteOrder ?? onRemove;
  const hasActions = Boolean(viewHandler || editHandler || deleteHandler);
  const columnCount = hasActions ? 7 : 6;
  const pendingOrder =
    pendingDeleteOrderId === null
      ? null
      : orderList.find((order) => order.orderId === pendingDeleteOrderId) ?? null;
  const classes = ['orders-table', className]
    .filter((value): value is string => Boolean(value))
    .join(' ');

  function handleView(order: Order): void {
    viewHandler?.(order);
  }

  function handleEdit(order: Order): void {
    editHandler?.(order);
  }

  function requestDelete(order: Order): void {
    deleteHandler?.(order);
  }

  function confirmDelete(): void {
    if (isActionInProgress) {
      return;
    }

    onConfirmDelete?.();
  }

  function cancelDelete(): void {
    if (isActionInProgress) {
      return;
    }

    onCancelDelete?.();
  }

  return (
    <section className={classes} aria-label="Órdenes registradas">
      {error ? (
        <div className="orders-table__error" role="alert">
          {error}
        </div>
      ) : null}

      {showLoading ? (
        <p className="orders-table__loading" role="status" aria-live="polite">
          Cargando órdenes…
        </p>
      ) : null}

      {pendingOrder ? (
        <div
          className="orders-table__confirmation"
          role="alertdialog"
          aria-labelledby="orders-delete-confirmation-title"
          aria-describedby="orders-delete-confirmation-description"
        >
          <h3 id="orders-delete-confirmation-title">Confirmar eliminación</h3>
          <p id="orders-delete-confirmation-description">
            ¿Deseas eliminar la orden {pendingOrder.orderId} de{' '}
            {pendingOrder.customerName}? Esta acción no se puede deshacer.
          </p>
          {actionError ? (
            <p className="orders-table__action-error" role="alert">
              {actionError}
            </p>
          ) : null}
          <div className="orders-table__confirmation-actions">
            <button
              type="button"
              className="orders-table__button orders-table__button--danger"
              onClick={confirmDelete}
              disabled={isActionInProgress}
              autoFocus
            >
              {isActionInProgress ? 'Eliminando…' : 'Sí, eliminar'}
            </button>
            <button
              type="button"
              className="orders-table__button"
              onClick={cancelDelete}
              disabled={isActionInProgress}
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : null}

      <div className="orders-table__scroll">
        <table className="orders-table__table">
          <caption className="orders-table__caption">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">Orden</th>
              <th scope="col">Cliente</th>
              <th scope="col">Líneas</th>
              <th scope="col">Total</th>
              <th scope="col">Estado</th>
              <th scope="col">Actualización</th>
              {hasActions ? <th scope="col">Acciones</th> : null}
            </tr>
          </thead>
          <tbody>
            {!showLoading && orderList.length === 0 ? (
              <tr>
                <td
                  className="orders-table__empty"
                  colSpan={columnCount}
                  role="status"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : null}

            {orderList.map((order) => {
              const rowIsDeleting =
                (isActionInProgress && pendingDeleteOrderId === order.orderId) ||
                (isDeleting && deletingOrderId === order.orderId);
              const isSelected = selectedOrderId === order.orderId;
              const rowClassName = [
                'orders-table__row',
                isSelected ? 'orders-table__row--selected' : '',
                rowIsDeleting ? 'orders-table__row--pending' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <tr
                  key={order.orderId}
                  className={rowClassName}
                  data-order-id={order.orderId}
                  data-selected={isSelected ? 'true' : undefined}
                  aria-busy={rowIsDeleting}
                >
                  <th scope="row" className="orders-table__order-id" data-label="Orden">
                    {order.orderId}
                  </th>
                  <td data-label="Cliente">{order.customerName}</td>
                  <td data-label="Líneas">
                    <span>
                      {order.items.length}{' '}
                      {order.items.length === 1 ? 'línea' : 'líneas'}
                    </span>
                    <span className="orders-table__units">
                      {countUnits(order)} unidades
                    </span>
                  </td>
                  <td data-label="Total">
                    {formatTotal
                      ? formatTotal(order.total, order)
                      : formatCurrency(order.total)}
                  </td>
                  <td data-label="Estado">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td data-label="Actualización">
                    <time dateTime={order.updatedAt}>
                      {formatDate(order.updatedAt)}
                    </time>
                  </td>
                  {hasActions ? (
                    <td data-label="Acciones">
                      <div className="orders-table__actions">
                        {viewHandler ? (
                          <button
                            type="button"
                            className="orders-table__button"
                            onClick={() => handleView(order)}
                            aria-label={`Ver detalle de la orden ${order.orderId}`}
                            disabled={rowIsDeleting}
                          >
                            Ver detalle
                          </button>
                        ) : null}
                        {editHandler ? (
                          <button
                            type="button"
                            className="orders-table__button"
                            onClick={() => handleEdit(order)}
                            aria-label={`Editar la orden ${order.orderId}`}
                            disabled={rowIsDeleting}
                          >
                            Editar
                          </button>
                        ) : null}
                        {deleteHandler ? (
                          <button
                            type="button"
                            className="orders-table__button orders-table__button--danger"
                            onClick={() => requestDelete(order)}
                            aria-label={`Eliminar la orden ${order.orderId}`}
                            disabled={isDeleting || isActionInProgress}
                          >
                            {rowIsDeleting ? 'Eliminando…' : 'Eliminar'}
                          </button>
                        ) : null}
                      </div>
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default OrdersTable;