import { Order } from '../../domain/orders/order.model';
import { UpdateOrderInput } from '../../domain/orders/update-order-input.model';

/**
 * Token de inyección del puerto de actualización.
 *
 * Se utiliza un Symbol para desacoplar los consumidores de aplicación de la
 * implementación concreta y evitar colisiones con otros proveedores del módulo.
 */
export const ORDER_UPDATER_PORT = Symbol('ORDER_UPDATER_PORT');

/**
 * Puerto de salida que define la actualización de órdenes.
 *
 * La aplicación depende únicamente de este contrato; el adaptador de
 * persistencia decide cómo aplicar los cambios y cómo traducir una orden
 * inexistente o un fallo de almacenamiento a los errores de dominio.
 */
export interface OrderUpdaterPort {
  /**
   * Actualiza una orden existente sin crearla implícitamente.
   *
   * @param orderId Identificador de la orden que se desea actualizar.
   * @param input Cambios parciales validados por la capa de aplicación.
   * @returns La representación persistida y actualizada de la orden.
   */
  update(orderId: string, input: UpdateOrderInput): Promise<Order>;
}