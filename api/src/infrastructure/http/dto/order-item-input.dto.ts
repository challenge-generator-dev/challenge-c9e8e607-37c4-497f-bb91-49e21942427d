import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

import type { OrderItemInput } from '../../../domain/orders/order-item-input.model';

/**
 * Representa una línea del pedido recibida por HTTP. Las transformaciones se
 * ejecutan antes de validar para que los formularios puedan enviar números
 * como texto sin trasladar esa conversión a los casos de uso.
 */
export class OrderItemInputDto implements OrderItemInput {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'productId debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'productId es obligatorio' })
  @MaxLength(120, { message: 'productId no puede superar los 120 caracteres' })
  public productId!: string;

  @Type(() => Number)
  @IsInt({ message: 'quantity debe ser un número entero' })
  @Min(1, { message: 'quantity debe ser mayor que cero' })
  public quantity!: number;

  @Type(() => Number)
  @IsNumber(
    { allowInfinity: false, allowNaN: false, maxDecimalPlaces: 2 },
    { message: 'unitPrice debe ser un importe válido con hasta dos decimales' },
  )
  @Min(0, { message: 'unitPrice no puede ser negativo' })
  public unitPrice!: number;

  /**
   * Entrega una copia del contrato de entrada para evitar que los adaptadores
   * posteriores dependan de los decoradores o del estado del DTO HTTP.
   */
  public toOrderItemInput(): OrderItemInput {
    return {
      productId: this.productId,
      quantity: this.quantity,
      unitPrice: this.unitPrice,
    };
  }
}