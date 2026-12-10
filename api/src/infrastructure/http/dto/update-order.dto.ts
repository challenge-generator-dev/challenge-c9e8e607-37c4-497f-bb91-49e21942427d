import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { UpdateOrderInput } from '../../../domain/orders/update-order-input.model';
import { ORDER_STATUSES, OrderStatus } from '../../../domain/orders/order.model';
import { OrderItemInputDto } from './order-item-input.dto';

/**
 * DTO de entrada para PUT /orders/{orderId}.
 *
 * Todos los campos son opcionales porque la operación actualiza solo los
 * atributos enviados, pero cuando un campo está presente debe cumplir las
 * mismas reglas que en la creación. El estado se restringe al vocabulario del
 * dominio para evitar transiciones con valores desconocidos.
 */
export class UpdateOrderDto implements UpdateOrderInput {
  @IsOptional()
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName no puede ser una cadena vacía' })
  @MaxLength(120, { message: 'customerName no puede superar 120 caracteres' })
  customerName?: string;

  @IsOptional()
  @IsArray({ message: 'items debe ser una colección de ítems' })
  @ArrayNotEmpty({ message: 'items no puede ser una colección vacía' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items?: OrderItemInputDto[];

  @IsOptional()
  @IsIn([...ORDER_STATUSES], {
    message: `status debe ser uno de: ${ORDER_STATUSES.join(', ')}`,
  })
  status?: OrderStatus;
}