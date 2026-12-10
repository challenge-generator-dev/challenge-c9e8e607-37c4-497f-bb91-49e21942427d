import { Order } from '../../domain/orders/order.model';

/**
 * Token de inyección del puerto de lectura. Permite sustituir el adaptador de
 * persistencia sin modificar los consumidores de la capa de aplicación.
 */
export const ORDER_READER_PORT = Symbol.for(
  'orders.application.ports.OrderReaderPort',
);

export const ORDER_READER_PORT_TOKEN = ORDER_READER_PORT;
export const ORDER_READER_TOKEN = ORDER_READER_PORT;
export const ORDER_READER = ORDER_READER_PORT;
export const LIST_ORDERS_PORT = ORDER_READER_PORT;
export const ORDER_READER_REPOSITORY = ORDER_READER_PORT;

/**
 * Puerto de salida para consultar el catálogo de órdenes. Una colección sin
 * elementos se representa con un arreglo vacío; los fallos del almacenamiento
 * deben propagarse para que la capa de interfaz los traduzca correctamente.
 */
export interface OrderReaderPort {
  list(): Promise<Order[]>;
}

export type OrderReader = OrderReaderPort;
export type OrderReaderUseCase = OrderReaderPort;
export type OrderReaderToken = typeof ORDER_READER_PORT;