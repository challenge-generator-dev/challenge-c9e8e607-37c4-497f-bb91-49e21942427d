export interface OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderItemInputErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

export function createOrderItemInput(
  productId = '',
  quantity = 1,
  unitPrice = 0,
): OrderItemInput {
  return {
    productId,
    quantity,
    unitPrice,
  };
}

export function validateOrderItemInput(
  input: OrderItemInput,
): OrderItemInputErrors {
  const errors: OrderItemInputErrors = {};

  if (input.productId.trim().length === 0) {
    errors.productId = 'El identificador del producto es obligatorio.';
  }

  if (!Number.isInteger(input.quantity) || input.quantity < 1) {
    errors.quantity = 'La cantidad debe ser un entero mayor o igual que 1.';
  }

  if (!Number.isFinite(input.unitPrice) || input.unitPrice <= 0) {
    errors.unitPrice = 'El precio unitario debe ser mayor que cero.';
  }

  return errors;
}

export function hasOrderItemInputErrors(
  errors: OrderItemInputErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function calculateOrderItemSubtotal(input: OrderItemInput): number {
  const subtotal = input.quantity * input.unitPrice;

  return Math.round((subtotal + Number.EPSILON) * 100) / 100;
}

export function normalizeOrderItemInput(
  input: OrderItemInput,
): OrderItemInput {
  return {
    productId: input.productId.trim(),
    quantity: input.quantity,
    unitPrice: Math.round((input.unitPrice + Number.EPSILON) * 100) / 100,
  };
}