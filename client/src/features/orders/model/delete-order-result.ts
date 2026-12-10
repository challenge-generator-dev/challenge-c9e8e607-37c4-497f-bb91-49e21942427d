export interface DeleteOrderResult {
  orderId: string;
  deleted: boolean;
}

export function isDeleteOrderResult(
  value: unknown,
): value is DeleteOrderResult {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.orderId === 'string' &&
    candidate.orderId.trim().length > 0 &&
    typeof candidate.deleted === 'boolean'
  );
}

export function wasOrderDeleted(result: DeleteOrderResult): boolean {
  return result.deleted === true;
}

export function assertOrderDeleted(result: DeleteOrderResult): void {
  if (!isDeleteOrderResult(result)) {
    throw new Error('La respuesta de eliminación de la orden no es válida.');
  }

  if (!result.deleted) {
    throw new Error(
      `El API no confirmó la eliminación de la orden ${result.orderId}.`,
    );
  }
}

export function describeDeleteOrderResult(
  result: DeleteOrderResult,
): string {
  if (result.deleted) {
    return `La orden ${result.orderId} fue eliminada correctamente.`;
  }

  return `La orden ${result.orderId} no pudo eliminarse.`;
}

export function removeDeletedOrder<T extends { orderId: string }>(
  orders: readonly T[],
  result: DeleteOrderResult,
): T[] {
  if (!result.deleted) {
    return [...orders];
  }

  return orders.filter((order) => order.orderId !== result.orderId);
}