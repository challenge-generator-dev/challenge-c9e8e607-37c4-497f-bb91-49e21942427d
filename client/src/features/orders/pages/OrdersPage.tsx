import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { OrderDetails } from '../components/OrderDetails';
import { OrderForm } from '../components/OrderForm';
import { OrdersTable } from '../components/OrdersTable';
import { FeedbackBanner, type FeedbackMessage } from '../components/FeedbackBanner';
import { useCreateOrder } from '../hooks/use-create-order';
import { useDeleteOrder } from '../hooks/use-delete-order';
import { useOrders } from '../hooks/use-orders';
import { useUpdateOrder } from '../hooks/use-update-order';
import { createEmptyCreateOrderInput, type CreateOrderInput } from '../model/create-order-input';
import type { Order } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import type { OrdersApi } from '../ports/orders-api';

export interface OrdersPageProps {
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
}

function areSameOrders(currentOrders: readonly Order[], nextOrders: readonly Order[]): boolean {
  return (
    currentOrders.length === nextOrders.length &&
    currentOrders.every((order, index) => order === nextOrders[index])
  );
}

export function OrdersPage({ api = null, ordersApi = null }: OrdersPageProps) {
  const resolvedApi = api ?? ordersApi;
  const formSectionRef = useRef<HTMLElement>(null);
  const confirmDeleteButtonRef = useRef<HTMLButtonElement>(null);

  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<Order | null>(null);
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);
  const [formResetKey, setFormResetKey] = useState(0);

  const {
    orders: loadedOrders,
    isLoading: isLoadingOrders,
    error: ordersError,
    reload,
  } = useOrders({ api: resolvedApi, ordersApi: resolvedApi });

  const {
    create,
    isSubmitting: isCreating,
    error: createError,
  } = useCreateOrder({ api: resolvedApi, ordersApi: resolvedApi });

  const handleCollectionChange = useCallback((nextOrders: Order[]) => {
    setOrders((currentOrders) =>
      areSameOrders(currentOrders, nextOrders) ? currentOrders : nextOrders,
    );
  }, []);

  const {
    update,
    isSaving,
    error: updateError,
    order: updatedOrder,
  } = useUpdateOrder({
    api: resolvedApi,
    ordersApi: resolvedApi,
    orders,
    onOrdersChange: handleCollectionChange,
    onChange: handleCollectionChange,
  });

  const {
    remove,
    isDeleting,
    error: deleteError,
    deletedOrderId,
  } = useDeleteOrder({
    api: resolvedApi,
    ordersApi: resolvedApi,
    orders,
    onOrdersChange: handleCollectionChange,
    onChange: handleCollectionChange,
  });

  useEffect(() => {
    setOrders((currentOrders) =>
      areSameOrders(currentOrders, loadedOrders) ? currentOrders : [...loadedOrders],
    );
  }, [loadedOrders]);

  useEffect(() => {
    if (ordersError !== null) {
      setFeedback({ tone: 'error', message: ordersError });
    }
  }, [ordersError]);

  useEffect(() => {
    if (createError !== null) {
      setFeedback({ tone: 'error', message: createError });
    }
  }, [createError]);

  useEffect(() => {
    if (updateError !== null) {
      setFeedback({ tone: 'error', message: updateError });
    }
  }, [updateError]);

  useEffect(() => {
    if (deleteError !== null) {
      setFeedback({ tone: 'error', message: deleteError });
    }
  }, [deleteError]);

  useEffect(() => {
    if (updatedOrder !== null) {
      setFeedback({ tone: 'success', message: `La orden ${updatedOrder.orderId} se actualizó correctamente.` });
      setEditingOrder(null);
    }
  }, [updatedOrder]);

  useEffect(() => {
    if (deletedOrderId !== null) {
      setFeedback({ tone: 'success', message: `La orden ${deletedOrderId} se eliminó correctamente.` });
      setDeleteCandidate(null);
      setSelectedOrderId((currentId) => (currentId === deletedOrderId ? null : currentId));
    }
  }, [deletedOrderId]);

  useEffect(() => {
    if (deleteCandidate !== null) {
      confirmDeleteButtonRef.current?.focus();
    }
  }, [deleteCandidate]);

  const selectedOrder = useMemo(
    () => orders.find((order) => order.orderId === selectedOrderId) ?? null,
    [orders, selectedOrderId],
  );

  const isBusy = isLoadingOrders || isCreating || isSaving || isDeleting;

  const handleCreate = useCallback(
    async (input: CreateOrderInput) => {
      const created = await create(input);
      if (created !== null) {
        setOrders((currentOrders) => [created, ...currentOrders]);
        setFeedback({ tone: 'success', message: `La orden ${created.orderId} se creó correctamente.` });
        setFormResetKey((key) => key + 1);
      }
    },
    [create],
  );

  const handleUpdate = useCallback(
    async (orderId: string, input: UpdateOrderInput) => {
      await update(orderId, input);
    },
    [update],
  );

  const handleSelect = useCallback((order: Order) => {
    setSelectedOrderId(order.orderId);
  }, []);

  const handleEdit = useCallback((order: Order) => {
    setEditingOrder(order);
    setSelectedOrderId(order.orderId);
    formSectionRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleRequestDelete = useCallback((order: Order) => {
    setDeleteCandidate(order);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (deleteCandidate === null) {
      return;
    }
    await remove(deleteCandidate.orderId);
  }, [deleteCandidate, remove]);

  const handleCancelDelete = useCallback(() => {
    setDeleteCandidate(null);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingOrder(null);
  }, []);

  const handleDismissFeedback = useCallback(() => {
    setFeedback(null);
  }, []);

  const handleRefresh = useCallback(() => {
    void reload();
  }, [reload]);

  return (
    <main className="orders-page">
      <header>
        <h1>Órdenes</h1>
        <button type="button" onClick={handleRefresh} disabled={isBusy}>
          Actualizar listado
        </button>
      </header>

      {feedback !== null && (
        <FeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={handleDismissFeedback}
        />
      )}

      <section aria-labelledby="orders-list-title">
        <h2 id="orders-list-title">Listado de órdenes</h2>
        <OrdersTable
          orders={orders}
          isLoading={isLoadingOrders}
          error={ordersError}
          selectedOrderId={selectedOrderId}
          deletingOrderId={isDeleting ? deleteCandidate?.orderId ?? null : null}
          isDeleting={isDeleting}
          pendingDeleteOrderId={deleteCandidate?.orderId ?? null}
          isActionInProgress={isBusy}
          actionError={deleteError}
          onView={handleSelect}
          onEdit={handleEdit}
          onDelete={handleRequestDelete}
          onConfirmDelete={handleConfirmDelete}
          onCancelDelete={handleCancelDelete}
        />
      </section>

      {selectedOrder !== null && (
        <OrderDetails
          order={selectedOrder}
          isLoading={false}
          isUpdating={isSaving}
          isDeleting={isDeleting}
          error={null}
          onClose={() => setSelectedOrderId(null)}
          onEdit={handleEdit}
          onDelete={handleRequestDelete}
          onRefresh={handleRefresh}
        />
      )}

      <section ref={formSectionRef} aria-labelledby="order-form-title">
        <h2 id="order-form-title">{editingOrder !== null ? 'Editar orden' : 'Nueva orden'}</h2>
        {editingOrder !== null ? (
          <OrderForm
            key={`edit-${editingOrder.orderId}`}
            mode="edit"
            order={editingOrder}
            orderId={editingOrder.orderId}
            isSubmitting={isSaving}
            submitError={updateError}
            onSubmit={(input: UpdateOrderInput) => handleUpdate(editingOrder.orderId, input)}
            onCancel={handleCancelEdit}
            submitLabel="Guardar cambios"
            showStatus
          />
        ) : (
          <OrderForm
            key={`create-${formResetKey}`}
            mode="create"
            initialValues={createEmptyCreateOrderInput()}
            isSubmitting={isCreating}
            submitError={createError}
            onSubmit={(input: CreateOrderInput) => handleCreate(input)}
            submitLabel="Crear orden"
          />
        )}
      </section>
    </main>
  );
}