import type {
  OrderItemInput,
  OrderItemInputErrors,
} from './order-item-input';
import {
  hasOrderItemInputErrors,
  normalizeOrderItemInput,
  validateOrderItemInput,
} from './order-item-input';

export interface CreateOrderInput {
  customerName: string;
  items: OrderItemInput[];
}

export interface CreateOrderInputErrors {
  customerName?: string;
  items?: string;
  itemErrors?: OrderItemInputErrors[];
}

export function createEmptyCreateOrderInput(): CreateOrderInput {
  return {
    customerName: '',
    items: [],
  };
}

export function validateCreateOrderInput(
  input: CreateOrderInput,
): CreateOrderInputErrors {
  const errors: CreateOrderInputErrors = {};

  if (input.customerName.trim().length < 2) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (input.items.length === 0) {
    errors.items = 'La orden debe incluir al menos una línea.';
  }

  const itemErrors = input.items.map((item) => validateOrderItemInput(item));
  const hasInvalidItems = itemErrors.some((itemError) =>
    hasOrderItemInputErrors(itemError),
  );

  if (hasInvalidItems) {
    errors.itemErrors = itemErrors;
  }

  return errors;
}

export function hasCreateOrderInputErrors(
  errors: CreateOrderInputErrors,
): boolean {
  return (
    errors.customerName !== undefined ||
    errors.items !== undefined ||
    errors.itemErrors !== undefined
  );
}

export function normalizeCreateOrderInput(
  input: CreateOrderInput,
): CreateOrderInput {
  return {
    customerName: input.customerName.trim(),
    items: input.items.map((item) => normalizeOrderItemInput(item)),
  };
}