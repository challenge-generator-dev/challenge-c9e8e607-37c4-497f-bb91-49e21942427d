import type { CreateOrderInput } from './create-order-input';
import { normalizeCreateOrderInput } from './create-order-input';
import type { Order, OrderStatus } from './order';
import type { OrderItemInput } from './order-item-input';
import { createOrderItemInput } from './order-item-input';
import type { UpdateOrderInput } from './update-order-input';
import { normalizeUpdateOrderInput } from './update-order-input';

/**
 * Valores crudos del formulario. Se mantienen como texto porque provienen de
 * controles de entrada y no deben acoplarse al contrato HTTP de órdenes.
 */
export interface OrderFormLineValues {
  productId: string;
  quantity: string;
  unitPrice: string;
}

export interface OrderFormValues {
  customerName: string;
  items: OrderFormLineValues[];
}

export interface OrderFormLineErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

export interface OrderFormErrors {
  customerName?: string;
  items?: string;
  itemErrors?: OrderFormLineErrors[];
}

export function createEmptyOrderFormLine(): OrderFormLineValues {
  return {
    productId: '',
    quantity: '1',
    unitPrice: '',
  };
}

export function createEmptyOrderFormValues(): OrderFormValues {
  return {
    customerName: '',
    items: [createEmptyOrderFormLine()],
  };
}

export function createOrderFormValuesFromOrder(
  order: Order,
): OrderFormValues {
  return {
    customerName: order.customerName,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: String(item.quantity),
      unitPrice: String(item.unitPrice),
    })),
  };
}

function parseQuantity(rawValue: string): number {
  const trimmedValue = rawValue.trim();

  if (trimmedValue.length === 0) {
    return Number.NaN;
  }

  const parsedValue = Number(trimmedValue);

  return Number.isInteger(parsedValue) ? parsedValue : Number.NaN;
}

function parseUnitPrice(rawValue: string): number {
  const trimmedValue = rawValue.trim().replace(',', '.');

  if (trimmedValue.length === 0) {
    return Number.NaN;
  }

  const parsedValue = Number(trimmedValue);

  return Number.isFinite(parsedValue) ? parsedValue : Number.NaN;
}

export function toOrderItemInputs(
  values: OrderFormValues,
): OrderItemInput[] {
  return values.items.map((line) =>
    createOrderItemInput(
      line.productId.trim(),
      parseQuantity(line.quantity),
      parseUnitPrice(line.unitPrice),
    ),
  );
}

export function validateOrderFormValues(
  values: OrderFormValues,
): OrderFormErrors {
  const errors: OrderFormErrors = {};

  if (values.customerName.trim().length < 2) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (values.items.length === 0) {
    errors.items = 'La orden debe incluir al menos una línea.';
    return errors;
  }

  const itemErrors = values.items.map((line): OrderFormLineErrors => {
    const lineErrors: OrderFormLineErrors = {};

    if (line.productId.trim().length === 0) {
      lineErrors.productId = 'El identificador del producto es obligatorio.';
    }

    const quantity = parseQuantity(line.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
      lineErrors.quantity =
        'La cantidad debe ser un entero mayor o igual que 1.';
    }

    const unitPrice = parseUnitPrice(line.unitPrice);

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      lineErrors.unitPrice = 'El precio unitario debe ser mayor que cero.';
    }

    return lineErrors;
  });

  const hasInvalidLines = itemErrors.some(
    (lineErrors) => Object.keys(lineErrors).length > 0,
  );

  if (hasInvalidLines) {
    errors.itemErrors = itemErrors;
  }

  return errors;
}

export function hasOrderFormErrors(errors: OrderFormErrors): boolean {
  if (errors.customerName !== undefined || errors.items !== undefined) {
    return true;
  }

  return (
    errors.itemErrors?.some(
      (lineErrors) => Object.keys(lineErrors).length > 0,
    ) ?? false
  );
}

export function toCreateOrderInput(
  values: OrderFormValues,
): CreateOrderInput {
  return normalizeCreateOrderInput({
    customerName: values.customerName,
    items: toOrderItemInputs(values),
  });
}

export function toUpdateOrderInput(
  values: OrderFormValues,
  status?: OrderStatus,
): UpdateOrderInput {
  const input: UpdateOrderInput = {
    customerName: values.customerName,
    items: toOrderItemInputs(values),
  };

  if (status !== undefined) {
    input.status = status;
  }

  return normalizeUpdateOrderInput(input);
}