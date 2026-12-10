export interface DeleteOrderResultData {
  orderId: string;
  deleted: boolean;
}

/**
 * Resultado público de una operación de eliminación de pedidos.
 *
 * Se expone como clase para que los adaptadores puedan construirlo tanto desde
 * un identificador como desde un objeto literal, manteniendo la misma forma que
 * el contrato HTTP y sin acoplar el dominio al transporte.
 */
export class DeleteOrderResult implements DeleteOrderResultData {
  public orderId: string;
  public deleted: boolean;

  constructor(data: DeleteOrderResultData);
  constructor(orderId: string, deleted: boolean);
  constructor(dataOrOrderId: DeleteOrderResultData | string, deleted?: boolean) {
    const data: DeleteOrderResultData =
      typeof dataOrOrderId === 'string'
        ? { orderId: dataOrOrderId, deleted: deleted ?? false }
        : dataOrOrderId;

    if (!data || typeof data.orderId !== 'string' || data.orderId.trim().length === 0) {
      throw new TypeError('El resultado de eliminación requiere un orderId válido');
    }
    if (typeof data.deleted !== 'boolean') {
      throw new TypeError('El resultado de eliminación requiere el indicador deleted');
    }

    this.orderId = data.orderId.trim();
    this.deleted = data.deleted;
  }

  /** Confirma que el pedido fue eliminado por la operación ejecutada. */
  static success(orderId: string): DeleteOrderResult {
    return new DeleteOrderResult(orderId, true);
  }

  /** Representa una eliminación que no confirmó cambios sobre el pedido. */
  static notDeleted(orderId: string): DeleteOrderResult {
    return new DeleteOrderResult(orderId, false);
  }

  get wasDeleted(): boolean {
    return this.deleted;
  }

  toJSON(): DeleteOrderResultData {
    return {
      orderId: this.orderId,
      deleted: this.deleted,
    };
  }
}

/**
 * Fábrica funcional equivalente al constructor para los casos en los que el
 * adaptador solo dispone de los dos datos del contrato.
 */
export function createDeleteOrderResult(
  orderId: string,
  deleted: boolean,
): DeleteOrderResult {
  return new DeleteOrderResult(orderId, deleted);
}