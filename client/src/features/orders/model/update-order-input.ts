import {
  isOrderStatus,
  ORDER_STATUS_LABELS,
  type OrderStatus,
} from './order';
import type {
  OrderItemInput,
  OrderItemInputErrors,
} from './order-item-input';
import {
  hasOrderItemInputErrors,
  normalizeOrderItemInput,
  validateOrderItemInput,
} from './order-item-input';

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItemInput[];
  status?: OrderStatus;
}

export interface UpdateOrderInputErrors {
  customerName?: string;
  items?: string;
  status?: string;
  itemErrors?: OrderItemInputErrors[];
}

export function createEmptyUpdateOrderInput(): UpdateOrderInput {
  return {};
}

export function hasUpdateOrderChanges(input: UpdateOrderInput): boolean {
  return (
    input.customerName !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

export function validateUpdateOrderInput(
  input: UpdateOrderInput,
): UpdateOrderInputErrors {
  const errors: UpdateOrderInputErrors = {};

  if (!hasUpdateOrderChanges(input)) {
    errors.customerName = 'Debes indicar al menos un cambio para la orden.';
    return errors;
  }

  if (
    input.customerName !== undefined &&
    input.customerName.trim().length < 2
  ) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (input.items !== undefined) {
    if (input.items.length === 0) {
      errors.items = 'La orden debe conservar al menos una línea.';
    } else {
      const itemErrors = input.items.map((item) =>
        validateOrderItemInput(item),
      );
      const hasInvalidItems = itemErrors.some((itemError) =>
        hasOrderItemInputErrors(itemError),
      );

      if (hasInvalidItems) {
        errors.itemErrors = itemErrors;
      }
    }
  }

  if (input.status !== undefined && !isOrderStatus(input.status)) {
    errors.status = 'El estado de la orden no es válido.';
  }

  return errors;
}

export function hasUpdateOrderInputErrors(
  errors: UpdateOrderInputErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function describeUpdateOrderStatus(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}

export function normalizeUpdateOrderInput(
  input: UpdateOrderInput,
): UpdateOrderInput {
  const normalizedInput: UpdateOrderInput = {};

  if (input.customerName !== undefined) {
    normalizedInput.customerName = input.customerName.trim();
  }

  if (input.items !== undefined) {
    normalizedInput.items = input.items.map((item) =>
      normalizeOrderItemInput(item),
    );
  }

  if (input.status !== undefined) {
    normalizedInput.status = input.status;
  }

  return normalizedInput;
}