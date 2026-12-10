import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { CreateOrderInput } from '../../../domain/orders/create-order-input.model';
import { OrderItemInputDto } from './order-item-input.dto';

/**
 * DTO de entrada para POST /orders.
 *
 * El ValidationPipe transforma el cuerpo plano en una instancia de esta clase
 * y ejecuta las reglas declaradas antes de que el controlador delegue el caso
 * de uso. La clase implementa el contrato del dominio para que la capa HTTP no
 * filtre detalles de transporte hacia la aplicación.
 */
export class CreateOrderDto implements CreateOrderInput {
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName es obligatorio' })
  @MaxLength(120, { message: 'customerName no puede superar 120 caracteres' })
  customerName: string;

  @IsArray({ message: 'items debe ser una colección de ítems' })
  @ArrayNotEmpty({ message: 'items debe contener al menos un ítem' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items: OrderItemInputDto[];
}