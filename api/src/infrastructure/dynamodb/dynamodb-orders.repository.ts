import { Inject, Injectable, Optional } from '@nestjs/common';

import { ORDERS_TABLE_NAME } from '../../config/orders-table-name.provider';
import { DeleteOrderResult } from '../../domain/orders/delete-order-result.model';
import {
  Order,
  OrderData,
  OrderItem,
} from '../../domain/orders/order.model';
import { OrderRecord } from '../../domain/orders/order-record';
import {
  OrderConflictError,
  OrderNotFoundError,
} from '../../domain/orders/orders.errors';
import { UpdateOrderInput } from '../../domain/orders/update-order-input.model';
import { RuntimeCheck } from '../../application/runtime/runtime-status.model';
import { DYNAMODB_DOCUMENT_CLIENT } from './dynamodb-client.provider';
import { DynamoDbClientLike, DynamoDbOrderReader } from './dynamodb-order-reader';
import { OrderMapper } from './order.mapper';
import { DynamoDbOrderRemover } from './dynamodb-order-remover';
import { DynamoDbOrderUpdater } from './dynamodb-order-updater';

export interface DynamoDbOrdersRepositoryOptions {
  tableName?: string;
  ordersTableName?: string;
}

const DEFAULT_ORDERS_TABLE_NAME = 'orders';

function resolveTableName(
  tableNameOrOptions?: string | DynamoDbOrdersRepositoryOptions,
): string {
  if (
    typeof tableNameOrOptions === 'string' &&
    tableNameOrOptions.trim().length > 0
  ) {
    return tableNameOrOptions.trim();
  }

  if (tableNameOrOptions && typeof tableNameOrOptions === 'object') {
    const configured =
      tableNameOrOptions.tableName ?? tableNameOrOptions.ordersTableName;
    if (typeof configured === 'string' && configured.trim().length > 0) {
      return configured.trim();
    }
  }

  const environmentTableName =
    process.env.ORDERS_TABLE_NAME ?? process.env.DYNAMODB_ORDERS_TABLE;
  if (
    typeof environmentTableName === 'string' &&
    environmentTableName.trim().length > 0
  ) {
    return environmentTableName.trim();
  }

  return DEFAULT_ORDERS_TABLE_NAME;
}

/**
 * Adaptador de persistencia que coordina las operaciones de DynamoDB.
 * Las escrituras de creación y las lecturas de listado viven en sus piezas
 * especializadas; este repositorio las consume y no las redefine.
 */
@Injectable()
export class DynamoDbOrdersRepository {
  private readonly tableName: string;
  private readonly reader: DynamoDbOrderReader;
  private readonly updater: DynamoDbOrderUpdater;
  private readonly remover: DynamoDbOrderRemover;
  private readonly orderMapper?: OrderMapper;

  constructor(
    @Inject(DYNAMODB_DOCUMENT_CLIENT) client: DynamoDbClientLike,
    @Inject(ORDERS_TABLE_NAME)
    tableNameOrOptions?: string | DynamoDbOrdersRepositoryOptions,
    @Optional() orderMapper?: OrderMapper,
  ) {
    this.tableName = resolveTableName(tableNameOrOptions);
    this.orderMapper = orderMapper;
    this.reader = new DynamoDbOrderReader(client, this.tableName);
    this.updater = new DynamoDbOrderUpdater(client, this.tableName);
    this.remover = new DynamoDbOrderRemover(client, this.tableName);
  }

  async getById(orderId: string): Promise<Order> {
    const id = this.requireOrderId(orderId);
    const orders = await this.reader.list();
    const order = orders.find((candidate) => candidate.orderId === id);

    if (!order) {
      throw new OrderNotFoundError(id);
    }

    return order;
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.getById(orderId);
  }

  async findById(orderId: string): Promise<Order | undefined> {
    const id = this.requireOrderId(orderId);
    const orders = await this.reader.list();
    return orders.find((candidate) => candidate.orderId === id);
  }

  async exists(orderId: string): Promise<boolean> {
    const order = await this.findById(orderId);
    return order !== undefined;
  }

  async count(): Promise<number> {
    const orders = await this.reader.list();
    return orders.length;
  }

  async update(orderId: string, input: UpdateOrderInput): Promise<Order> {
    const id = this.requireOrderId(orderId);
    return this.updater.update(id, input);
  }

  async updateOrder(
    orderId: string,
    input: UpdateOrderInput,
  ): Promise<Order> {
    return this.update(orderId, input);
  }

  async remove(orderId: string): Promise<void> {
    const id = this.requireOrderId(orderId);
    await this.remover.remove(id);
  }

  async delete(orderId: string): Promise<DeleteOrderResult> {
    const id = this.requireOrderId(orderId);
    await this.remover.remove(id);
    return DeleteOrderResult.success(id);
  }

  async deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    return this.delete(orderId);
  }

  /**
   * Comprobación de almacenamiento basada en una lectura real. El detalle
   * expone únicamente el tipo de fallo para no filtrar datos de configuración.
   */
  async checkStorage(): Promise<RuntimeCheck> {
    try {
      const orders = await this.reader.list();
      return {
        name: 'dynamodb',
        status: 'UP',
        detail:
          'Lectura de órdenes completada correctamente (' +
          orders.length +
          ' registros).',
      };
    } catch (error) {
      const failureName =
        error instanceof Error && error.name ? error.name : 'ErrorDesconocido';
      return {
        name: 'dynamodb',
        status: 'DOWN',
        detail:
          'No fue posible leer las órdenes desde DynamoDB (' +
          failureName +
          ').',
      };
    }
  }

  isOrderNotFoundError(error: unknown): error is OrderNotFoundError {
    return (
      error instanceof OrderNotFoundError ||
      (error instanceof Error && error.name === 'OrderNotFoundError')
    );
  }

  isOrderConflictError(error: unknown): error is OrderConflictError {
    return (
      error instanceof OrderConflictError ||
      (error instanceof Error && error.name === 'OrderConflictError')
    );
  }

  isOrderRecord(value: unknown): value is OrderRecord {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return false;
    }
    const orderId = (value as { orderId?: unknown }).orderId;
    return typeof orderId === 'string' && orderId.trim().length > 0;
  }

  /**
   * Punto de extensión para reutilizar el mapeador del adaptador cuando está
   * disponible. Si no se inyecta, se construye el modelo con sus datos públicos.
   */
  mapRecord(record: OrderRecord): Order {
    const mapper = this.orderMapper as unknown as
      | {
          toOrder?: (value: OrderRecord) => Order;
          toDomain?: (value: OrderRecord) => Order;
          fromRecord?: (value: OrderRecord) => Order;
        }
      | undefined;

    if (mapper) {
      if (typeof mapper.toOrder === 'function') {
        return mapper.toOrder(record);
      }
      if (typeof mapper.toDomain === 'function') {
        return mapper.toDomain(record);
      }
      if (typeof mapper.fromRecord === 'function') {
        return mapper.fromRecord(record);
      }
    }

    const data = record as unknown as OrderData;
    return new Order({
      orderId: data.orderId,
      customerName: data.customerName,
      items: (data.items ?? []).map((item) => new OrderItem(item)),
      status: data.status,
      total: data.total,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  getTableName(): string {
    return this.tableName;
  }

  private requireOrderId(orderId: string): string {
    if (typeof orderId !== 'string' || orderId.trim().length === 0) {
      throw new OrderNotFoundError(String(orderId));
    }
    return orderId;
  }
}

export { DynamoDbOrdersRepository as OrdersRepository };
export { DynamoDbOrdersRepository as DynamoDbOrderRepository };
export default DynamoDbOrdersRepository;