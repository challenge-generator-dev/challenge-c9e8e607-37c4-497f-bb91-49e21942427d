import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
} from '@nestjs/common';

import {
  ORDER_CREATOR_PORT,
  OrderCreatorPort,
} from '../../application/ports/order-creator.port';
import {
  ORDER_READER_PORT,
  OrderReaderPort,
} from '../../application/ports/order-reader.port';
import {
  ORDER_REMOVER_PORT,
  OrderRemoverPort,
} from '../../application/ports/order-remover.port';
import {
  ORDER_UPDATER_PORT,
  OrderUpdaterPort,
} from '../../application/ports/order-updater.port';
import { CreateOrderInput } from '../../domain/orders/create-order-input.model';
import { DeleteOrderResult } from '../../domain/orders/delete-order-result.model';
import { OrderItemInput } from '../../domain/orders/order-item-input.model';
import {
  isOrderStatus,
  Order,
} from '../../domain/orders/order.model';
import {
  OrderDomainError,
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/orders.errors';
import {
  UpdateOrderInput,
  UpdateOrderInputData,
} from '../../domain/orders/update-order-input.model';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

/**
 * Capa HTTP de órdenes. Los manejadores solo traducen la petición a los
 * puertos de aplicación y las excepciones a códigos HTTP; no contienen
 * lógica de persistencia.
 */
@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(ORDER_CREATOR_PORT)
    private readonly orderCreator: OrderCreatorPort,
    @Inject(ORDER_READER_PORT)
    private readonly orderReader: OrderReaderPort,
    @Inject(ORDER_UPDATER_PORT)
    private readonly orderUpdater: OrderUpdaterPort,
    @Inject(ORDER_REMOVER_PORT)
    private readonly orderRemover: OrderRemoverPort,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async receiveOrder(@Body() payload: CreateOrderDto): Promise<Order> {
    try {
      return await this.orderCreator.create(this.toCreateOrderInput(payload));
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Get()
  async fetchOrders(): Promise<Order[]> {
    try {
      return await this.orderReader.list();
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Get(':orderId')
  async getById(@Param('orderId') orderId: string): Promise<Order> {
    try {
      const normalizedOrderId = this.requireOrderId(orderId);
      const orders = await this.orderReader.list();
      const order = orders.find(
        (candidate) => candidate.orderId === normalizedOrderId,
      );

      if (!order) {
        throw new OrderNotFoundError(normalizedOrderId);
      }
      return order;
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Put(':orderId')
  async update(
    @Param('orderId') orderId: string,
    @Body() payload: UpdateOrderDto,
  ): Promise<Order> {
    try {
      return await this.orderUpdater.update(
        this.requireOrderId(orderId),
        this.toUpdateOrderInput(payload),
      );
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Delete(':orderId')
  async remove(@Param('orderId') orderId: string): Promise<DeleteOrderResult> {
    try {
      const normalizedOrderId = this.requireOrderId(orderId);
      await this.orderRemover.remove(normalizedOrderId);
      return DeleteOrderResult.success(normalizedOrderId);
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  private toCreateOrderInput(payload: CreateOrderDto): CreateOrderInput {
    if (!payload || typeof payload !== 'object') {
      throw new OrderValidationError(['El cuerpo de la petición es obligatorio']);
    }

    const customerName =
      typeof payload.customerName === 'string'
        ? payload.customerName.trim()
        : '';
    if (customerName.length === 0) {
      throw new OrderValidationError([
        'customerName debe ser un texto no vacío',
      ]);
    }

    if (!Array.isArray(payload.items) || payload.items.length === 0) {
      throw new OrderValidationError([
        'items debe contener al menos un ítem de la orden',
      ]);
    }

    const items = payload.items.map((item, index) =>
      this.toOrderItemInput(item, index),
    );

    return new CreateOrderInput({ customerName, items });
  }

  private toUpdateOrderInput(payload: UpdateOrderDto): UpdateOrderInput {
    if (!payload || typeof payload !== 'object') {
      throw new OrderValidationError(['El cuerpo de la petición es obligatorio']);
    }

    const input: UpdateOrderInputData = {};

    if (payload.customerName !== undefined) {
      if (
        typeof payload.customerName !== 'string' ||
        payload.customerName.trim().length === 0
      ) {
        throw new OrderValidationError([
          'customerName debe ser un texto no vacío',
        ]);
      }
      input.customerName = payload.customerName.trim();
    }

    if (payload.items !== undefined) {
      if (!Array.isArray(payload.items) || payload.items.length === 0) {
        throw new OrderValidationError([
          'items debe contener al menos un ítem cuando se envía',
        ]);
      }
      input.items = payload.items.map((item, index) =>
        this.toOrderItemInput(item, index),
      );
    }

    if (payload.status !== undefined) {
      if (!isOrderStatus(payload.status)) {
        throw new OrderValidationError([
          'status debe ser PENDING, CONFIRMED o CANCELLED',
        ]);
      }
      input.status = payload.status;
    }

    if (
      input.customerName === undefined &&
      input.items === undefined &&
      input.status === undefined
    ) {
      throw new OrderValidationError([
        'La actualización debe incluir customerName, items o status',
      ]);
    }

    return new UpdateOrderInput(input);
  }

  private toOrderItemInput(rawItem: unknown, index: number): OrderItemInput {
    if (
      !rawItem ||
      typeof rawItem !== 'object' ||
      Array.isArray(rawItem)
    ) {
      throw new OrderValidationError([
        `items[${index}] debe ser un objeto con productId, quantity y unitPrice`,
      ]);
    }

    const record = rawItem as Record<string, unknown>;
    const productId =
      typeof record.productId === 'string' ? record.productId.trim() : '';

    if (productId.length === 0) {
      throw new OrderValidationError([
        `items[${index}].productId debe ser un texto no vacío`,
      ]);
    }
    if (
      typeof record.quantity !== 'number' ||
      !Number.isInteger(record.quantity) ||
      record.quantity <= 0
    ) {
      throw new OrderValidationError([
        `items[${index}].quantity debe ser un entero positivo`,
      ]);
    }
    if (
      typeof record.unitPrice !== 'number' ||
      !Number.isFinite(record.unitPrice) ||
      record.unitPrice < 0
    ) {
      throw new OrderValidationError([
        `items[${index}].unitPrice debe ser un número mayor o igual que cero`,
      ]);
    }

    return new OrderItemInput({
      productId,
      quantity: record.quantity,
      unitPrice: record.unitPrice,
    });
  }

  private requireOrderId(orderId: string): string {
    const normalizedOrderId =
      typeof orderId === 'string' ? orderId.trim() : '';

    if (normalizedOrderId.length === 0) {
      throw new OrderValidationError(['orderId es obligatorio']);
    }
    return normalizedOrderId;
  }

  private toHttpException(error: unknown): HttpException {
    if (error instanceof HttpException) {
      return error;
    }

    if (error instanceof OrderDomainError) {
      const body: Record<string, unknown> = {
        statusCode: error.httpStatus,
        error: error.code,
        message: error.message,
      };
      if (error.issues.length > 0) {
        body.issues = error.issues;
      }
      return new HttpException(body, error.httpStatus);
    }

    const errorName = error instanceof Error ? error.name : 'Error';
    const status = this.resolveErrorStatus(errorName);
    const rawMessage =
      error instanceof Error ? error.message : 'Error inesperado';
    const message =
      status === HttpStatus.INTERNAL_SERVER_ERROR
        ? 'No fue posible completar la operación de órdenes'
        : rawMessage;

    return new HttpException(
      {
        statusCode: status,
        error: errorName,
        message,
      },
      status,
    );
  }

  private resolveErrorStatus(errorName: string): number {
    switch (errorName) {
      case 'OrderValidationError':
      case 'RuntimeConfigValidationError':
        return HttpStatus.BAD_REQUEST;
      case 'OrderNotFoundError':
        return HttpStatus.NOT_FOUND;
      case 'OrderConflictError':
      case 'ConditionalCheckFailedException':
        return HttpStatus.CONFLICT;
      case 'OrderStorageError':
      case 'RuntimeConfigurationError':
      case 'StorageReadinessError':
        return HttpStatus.SERVICE_UNAVAILABLE;
      default:
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }
  }
}