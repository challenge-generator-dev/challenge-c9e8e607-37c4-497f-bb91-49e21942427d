import { CreateOrderInput } from '../../domain/orders/create-order-input.model';
import { Order } from '../../domain/orders/order.model';

/**
 * Token de inyección del puerto de creación. La capa de aplicación publica el
 * contrato y los adaptadores se registran contra este símbolo, sin exponer
 * detalles de DynamoDB a los casos de uso ni a los controladores.
 */
export const ORDER_CREATOR_PORT = Symbol.for(
  'orders.application.ports.OrderCreatorPort',
);

export const ORDER_CREATOR_PORT_TOKEN = ORDER_CREATOR_PORT;
export const ORDER_CREATOR_TOKEN = ORDER_CREATOR_PORT;
export const ORDER_CREATOR = ORDER_CREATOR_PORT;
export const CREATE_ORDER_PORT = ORDER_CREATOR_PORT;
export const ORDER_CREATOR_REPOSITORY = ORDER_CREATOR_PORT;

/**
 * Puerto de salida para persistir nuevas órdenes. La implementación debe
 * generar la identidad y las marcas temporales, calcular el total, rechazar
 * duplicados y devolver la orden completa que quedó almacenada.
 */
export interface OrderCreatorPort {
  create(input: CreateOrderInput): Promise<Order>;
}

export type OrderCreator = OrderCreatorPort;
export type OrderCreatorUseCase = OrderCreatorPort;
export type OrderCreatorToken = typeof ORDER_CREATOR_PORT;