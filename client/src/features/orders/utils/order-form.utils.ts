import type { CreateOrderInput } from '../model/create-order-input';
import { normalizeCreateOrderInput } from '../model/create-order-input';
import type {
  OrderFormErrors,
  OrderFormValues,
} from '../model/order-form.model';
import type { OrderItemInput } from '../model/order-item-input';
import { normalizeOrderItemInput } from '../model/order-item-input';
import type { Order, OrderStatus } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import { normalizeUpdateOrderInput } from '../model/update-order-input';

/**
 * Representación editable de una línea: los campos numéricos se conservan como
 * texto para permitir estados intermedios válidos en un input controlado.
 */
export interface OrderItemFormDraft {
  productId: string;
  quantity: string;
  unitPrice: string;
}

export interface OrderFormDraft {
  customerName: string;
  items: OrderItemFormDraft[];
  status: OrderStatus;
}

export interface OrderItemFormFieldErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

export interface OrderFormFieldErrors {
  customerName?: string;
  items?: string;
  status?: string;
  itemErrors?: OrderItemFormFieldErrors[];
}

export interface CreateEmptyOrderFormOptions {
  readonly status?: OrderStatus;
  readonly withEmptyItem?: boolean;
}

export const DEFAULT_ORDER_FORM_STATUS: OrderStatus = 'PENDING';

export const ORDER_FORM_STATUS_OPTIONS = [
  'PENDING',
  'CONFIRMED',
  'CANCELLED',
] as const satisfies readonly OrderStatus[];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isOrderStatusValue(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_FORM_STATUS_OPTIONS as readonly string[]).includes(value)
  );
}

function readText(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  return '';
}

function readItemDraft(value: unknown): OrderItemFormDraft {
  const record = isRecord(value) ? value : {};

  return {
    productId: readText(record.productId),
    quantity: readText(record.quantity),
    unitPrice: readText(record.unitPrice),
  };
}

function readOrderFormDraft(values: OrderFormValues): OrderFormDraft {
  const record = (values ?? {}) as unknown as Record<string, unknown>;
  const rawItems = Array.isArray(record.items) ? record.items : [];
  const rawStatus = record.status;

  return {
    customerName: readText(record.customerName),
    items: rawItems.map((item) => readItemDraft(item)),
    status: isOrderStatusValue(rawStatus)
      ? rawStatus
      : DEFAULT_ORDER_FORM_STATUS,
  };
}

function toFormValues(draft: OrderFormDraft): OrderFormValues {
  return draft as unknown as OrderFormValues;
}

function writeFormValues(
  source: OrderFormValues,
  draft: OrderFormDraft,
): OrderFormValues {
  const sourceRecord = (source ?? {}) as unknown as Record<string, unknown>;

  return {
    ...sourceRecord,
    customerName: draft.customerName,
    items: draft.items,
    status: draft.status,
  } as unknown as OrderFormValues;
}

function parseNumericField(rawValue: string): number {
  const trimmed = rawValue.trim();

  if (trimmed.length === 0) {
    return Number.NaN;
  }

  return Number(trimmed.replace(',', '.'));
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatNumberForInput(value: number): string {
  if (!Number.isFinite(value)) {
    return '';
  }

  return String(roundMoney(value));
}

function hasItemErrors(errors: OrderItemFormFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

function toOrderItemInput(value: unknown): OrderItemInput {
  const draft = readItemDraft(value);

  return normalizeOrderItemInput({
    productId: draft.productId,
    quantity: parseNumericField(draft.quantity),
    unitPrice: parseNumericField(draft.unitPrice),
  });
}

function validateItemDraft(value: unknown): OrderItemFormFieldErrors {
  const draft = readItemDraft(value);
  const errors: OrderItemFormFieldErrors = {};
  const quantityText = draft.quantity.trim();
  const unitPriceText = draft.unitPrice.trim();

  if (draft.productId.trim().length === 0) {
    errors.productId = 'El identificador del producto es obligatorio.';
  }

  if (quantityText.length === 0) {
    errors.quantity = 'La cantidad es obligatoria.';
  } else {
    const quantity = parseNumericField(quantityText);

    if (!Number.isInteger(quantity) || quantity < 1) {
      errors.quantity = 'La cantidad debe ser un entero mayor o igual que 1.';
    }
  }

  if (unitPriceText.length === 0) {
    errors.unitPrice = 'El precio unitario es obligatorio.';
  } else {
    const unitPrice = parseNumericField(unitPriceText);

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      errors.unitPrice = 'El precio unitario debe ser mayor que cero.';
    }
  }

  return errors;
}

function areItemsEqualToOrder(
  items: OrderItemInput[],
  order: Order,
): boolean {
  if (items.length !== order.items.length) {
    return false;
  }

  return items.every((item, index) => {
    const orderItem = order.items[index];

    return (
      item.productId === orderItem.productId.trim() &&
      item.quantity === orderItem.quantity &&
      roundMoney(item.unitPrice) === roundMoney(orderItem.unitPrice)
    );
  });
}

export function createEmptyOrderItemDraft(): OrderItemFormDraft {
  return {
    productId: '',
    quantity: '1',
    unitPrice: '',
  };
}

export function createEmptyOrderFormValues(
  statusOrOptions: OrderStatus | CreateEmptyOrderFormOptions = {},
): OrderFormValues {
  const options: CreateEmptyOrderFormOptions =
    typeof statusOrOptions === 'string'
      ? { status: statusOrOptions }
      : statusOrOptions;
  const status = isOrderStatusValue(options.status)
    ? options.status
    : DEFAULT_ORDER_FORM_STATUS;
  const items = options.withEmptyItem === true
    ? [createEmptyOrderItemDraft()]
    : [];

  return toFormValues({
    customerName: '',
    items,
    status,
  });
}

export function createOrderFormValuesFromOrder(
  order: Order,
): OrderFormValues {
  if (!isRecord(order)) {
    return createEmptyOrderFormValues();
  }

  const items = Array.isArray(order.items)
    ? order.items.map((item) => ({
        productId: readText(item.productId),
        quantity: formatNumberForInput(item.quantity),
        unitPrice: formatNumberForInput(item.unitPrice),
      }))
    : [];

  return {
    orderId: order.orderId,
    customerName: readText(order.customerName),
    items,
    status: isOrderStatusValue(order.status)
      ? order.status
      : DEFAULT_ORDER_FORM_STATUS,
  } as unknown as OrderFormValues;
}

export function addOrderItemFormValue(
  values: OrderFormValues,
  item: Partial<Record<keyof OrderItemFormDraft, unknown>> = {},
): OrderFormValues {
  const draft = readOrderFormDraft(values);
  const emptyItem = createEmptyOrderItemDraft();

  draft.items = [
    ...draft.items,
    {
      productId: readText(item.productId ?? emptyItem.productId),
      quantity: readText(item.quantity ?? emptyItem.quantity),
      unitPrice: readText(item.unitPrice ?? emptyItem.unitPrice),
    },
  ];

  return writeFormValues(values, draft);
}

export function updateOrderItemFormValue(
  values: OrderFormValues,
  index: number,
  patch: Partial<Record<keyof OrderItemFormDraft, unknown>>,
): OrderFormValues {
  const draft = readOrderFormDraft(values);

  if (!Number.isInteger(index) || index < 0 || index >= draft.items.length) {
    return values;
  }

  draft.items = draft.items.map((item, itemIndex) => {
    if (itemIndex !== index) {
      return item;
    }

    return {
      productId:
        patch.productId === undefined
          ? item.productId
          : readText(patch.productId),
      quantity:
        patch.quantity === undefined ? item.quantity : readText(patch.quantity),
      unitPrice:
        patch.unitPrice === undefined
          ? item.unitPrice
          : readText(patch.unitPrice),
    };
  });

  return writeFormValues(values, draft);
}

export function removeOrderItemFormValue(
  values: OrderFormValues,
  index: number,
): OrderFormValues {
  const draft = readOrderFormDraft(values);

  if (!Number.isInteger(index) || index < 0 || index >= draft.items.length) {
    return values;
  }

  draft.items = draft.items.filter((_, itemIndex) => itemIndex !== index);

  return writeFormValues(values, draft);
}

export function setOrderFormStatus(
  values: OrderFormValues,
  status: OrderStatus,
): OrderFormValues {
  const draft = readOrderFormDraft(values);

  draft.status = isOrderStatusValue(status)
    ? status
    : DEFAULT_ORDER_FORM_STATUS;

  return writeFormValues(values, draft);
}

export function validateOrderFormValues(
  values: OrderFormValues,
): OrderFormErrors {
  const draft = readOrderFormDraft(values);
  const errors: OrderFormFieldErrors = {};
  const customerName = draft.customerName.trim();

  if (customerName.length === 0) {
    errors.customerName = 'El nombre del cliente es obligatorio.';
  } else if (customerName.length < 2) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (draft.items.length === 0) {
    errors.items = 'La orden debe incluir al menos una línea.';
  }

  const itemErrors = draft.items.map((item) => validateItemDraft(item));

  if (itemErrors.some((itemError) => hasItemErrors(itemError))) {
    errors.itemErrors = itemErrors;
  }

  const rawStatus = (values as unknown as Record<string, unknown>).status;

  if (rawStatus !== undefined && !isOrderStatusValue(rawStatus)) {
    errors.status = 'El estado de la orden no es válido.';
  }

  return errors as unknown as OrderFormErrors;
}

export function hasOrderFormErrors(errors: OrderFormErrors): boolean {
  if (!isRecord(errors)) {
    return false;
  }

  return Object.values(errors).some((value) => {
    if (Array.isArray(value)) {
      return value.some(
        (entry) => isRecord(entry) && Object.keys(entry).length > 0,
      );
    }

    return value !== undefined && value !== null && value !== '';
  });
}

export function isOrderFormSubmittable(values: OrderFormValues): boolean {
  return !hasOrderFormErrors(validateOrderFormValues(values));
}

export function calculateOrderFormTotal(values: OrderFormValues): number {
  const draft = readOrderFormDraft(values);

  const total = draft.items.reduce((accumulator, item) => {
    const quantity = parseNumericField(item.quantity);
    const unitPrice = parseNumericField(item.unitPrice);

    if (
      !Number.isFinite(quantity) ||
      !Number.isFinite(unitPrice) ||
      quantity <= 0 ||
      unitPrice <= 0
    ) {
      return accumulator;
    }

    return accumulator + quantity * unitPrice;
  }, 0);

  return roundMoney(total);
}

export function toCreateOrderInput(
  values: OrderFormValues,
): CreateOrderInput {
  const draft = readOrderFormDraft(values);

  return normalizeCreateOrderInput({
    customerName: draft.customerName,
    items: draft.items.map((item) => toOrderItemInput(item)),
  });
}

export function toUpdateOrderInput(
  values: OrderFormValues,
  currentOrder?: Order | null,
): UpdateOrderInput {
  const draft = readOrderFormDraft(values);
  const input: UpdateOrderInput = {
    customerName: draft.customerName,
    items: draft.items.map((item) => toOrderItemInput(item)),
    status: draft.status,
  };

  if (!isRecord(currentOrder)) {
    return normalizeUpdateOrderInput(input);
  }

  const changes: UpdateOrderInput = {};

  if (draft.customerName.trim() !== currentOrder.customerName.trim()) {
    changes.customerName = input.customerName;
  }

  if (
    input.items !== undefined &&
    !areItemsEqualToOrder(input.items, currentOrder)
  ) {
    changes.items = input.items;
  }

  if (draft.status !== currentOrder.status) {
    changes.status = input.status;
  }

  return normalizeUpdateOrderInput(changes);
}

// Alias explícitos para mantener una única implementación de cada conversión.
export const createInitialOrderFormValues = createEmptyOrderFormValues;
export const mapOrderToFormValues = createOrderFormValuesFromOrder;
export const orderToFormValues = createOrderFormValuesFromOrder;
export const validateOrderForm = validateOrderFormValues;
export const buildCreateOrderInput = toCreateOrderInput;
export const mapOrderFormToCreateOrderInput = toCreateOrderInput;
export const buildUpdateOrderInput = toUpdateOrderInput;
export const mapOrderFormToUpdateOrderInput = toUpdateOrderInput;
export const getOrderFormTotal = calculateOrderFormTotal;