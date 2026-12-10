import { DeleteOrderResult } from '../../domain/orders/delete-order-result.model';

/**
 * Resultado que la capa de aplicación puede entregar al adaptador de entrada
 * una vez que el almacenamiento confirmó la eliminación de la orden.
 */
export type OrderRemovalResult = Readonly<DeleteOrderResult>;

/**
 * Token de inyección del puerto de eliminación.
 *
 * Permite sustituir el adaptador de DynamoDB por una implementación en memoria
 * durante las pruebas sin modificar los casos de uso que lo consumen.
 */
export const ORDER_REMOVER_PORT = Symbol('ORDER_REMOVER_PORT');

/**
 * Puerto de salida para eliminar órdenes existentes.
 *
 * El contrato no expone detalles del motor de persistencia. Una orden ausente
 * debe comunicarse como un error de dominio; una operación completada sin
 * errores equivale a una eliminación confirmada.
 */
export interface OrderRemoverPort {
  /**
   * Elimina la orden indicada sin realizar una escritura alternativa.
   *
   * @param orderId Identificador de la orden que debe existir en el almacenamiento.
   */
  remove(orderId: string): Promise<void>;
}