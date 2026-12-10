import type { CreateOrderInput } from '../model/create-order-input';
import type { DeleteOrderResult } from '../model/delete-order-result';
import type { Order } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';

export type RuntimeStatusValue = 'READY' | 'NOT_READY';

export type RuntimeCheckStatus = 'UP' | 'DOWN';

export interface RuntimeCheck {
  name: string;
  status: RuntimeCheckStatus;
  detail?: string;
}

export interface RuntimeStatus {
  status: RuntimeStatusValue;
  checks: RuntimeCheck[];
  timestamp: string;
}

/**
 * Puerto de órdenes consumido por los hooks de la feature.
 *
 * Los adaptadores concretos implementan estas operaciones; los consumidores
 * solo conocen los tipos del dominio y no detalles de transporte ni de
 * persistencia.
 */
export interface OrdersApi {
  getHealth(): Promise<RuntimeStatus>;
  createOrder(input: CreateOrderInput): Promise<Order>;
  listOrders(): Promise<Order[]>;
  getOrder(orderId: string): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(orderId: string): Promise<DeleteOrderResult>;
}

export type OrdersApiOperation = keyof OrdersApi;

export const ORDERS_API_OPERATIONS = [
  'getHealth',
  'createOrder',
  'listOrders',
  'getOrder',
  'updateOrder',
  'deleteOrder',
] as const satisfies readonly OrdersApiOperation[];