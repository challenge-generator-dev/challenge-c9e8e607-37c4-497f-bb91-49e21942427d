// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactElement,
} from 'react';
import type { Order, OrderStatus } from '../model/order';
import type { CreateOrderInput } from '../model/create-order-input';
import {
  hasCreateOrderInputErrors,
  normalizeCreateOrderInput,
  validateCreateOrderInput,
} from '../model/create-order-input';
import type { CreateOrderInputErrors } from '../model/create-order-input';
import type { UpdateOrderInput } from '../model/update-order-input';
import {
  hasUpdateOrderInputErrors,
  normalizeUpdateOrderInput,
  validateUpdateOrderInput,
} from '../model/update-order-input';
import type { UpdateOrderInputErrors } from '../model/update-order-input';
import type {
  OrderFormLineErrors,
  OrderFormValues,
} from '../model/order-form.model';

export type OrderFormMode = 'create' | 'edit' | 'update';
export type OrderFormCallback = (...args: any[]) => unknown;

export interface OrderFormProps {
  readonly mode?: OrderFormMode;
  readonly isEditing?: boolean;
  readonly order?: Order | null;
  readonly initialOrder?: Order | null;
  readonly orderId?: string;
  readonly initialValues?: OrderFormValues | Order | CreateOrderInput | null;
  readonly isSubmitting?: boolean;
  readonly isSaving?: boolean;
  readonly isPending?: boolean;
  readonly disabled?: boolean;
  readonly error?: string | null;
  readonly submitError?: string | null;
  readonly onSubmit?: OrderFormCallback;
  readonly onSubmitOrder?: OrderFormCallback;
  readonly onCreate?: OrderFormCallback;
  readonly onCreateOrder?: OrderFormCallback;
  readonly onUpdate?: OrderFormCallback;
  readonly onUpdateOrder?: OrderFormCallback;
  readonly onSave?: OrderFormCallback;
  readonly onSuccess?: OrderFormCallback;
  readonly onSaved?: OrderFormCallback;
  readonly onCancel?: () => void;
  readonly submitLabel?: string;
  readonly title?: string;
  readonly showStatus?: boolean;
  readonly className?: string;
}

interface OrderLineState {
  productId: string;
  quantity: string;
  unitPrice: string;
}

interface OrderFormState {
  customerName: string;
  items: OrderLineState[];
  status: OrderStatus;
}

interface NormalizedFormErrors {
  customerName?: string;
  items?: string;
  status?: string;
  itemErrors: OrderFormLineErrors[];
}

type OrderInputItem = CreateOrderInput['items'][number];
type EditableLineField = keyof OrderLineState;

const ORDER_STATUS_OPTIONS: ReadonlyArray<{ value: OrderStatus; label: string }> = [
  { value: 'PENDING', label: 'Pendiente' },
  { value: 'CONFIRMED', label: 'Confirmada' },
  { value: 'CANCELLED', label: 'Cancelada' },
];

const CUSTOMER_NAME_ERROR = 'El nombre del cliente debe tener al menos 2 caracteres.';
const PRODUCT_ID_ERROR = 'El identificador del producto es obligatorio.';
const QUANTITY_ERROR = 'La cantidad debe ser un entero mayor o igual que 1.';
const UNIT_PRICE_ERROR = 'El precio unitario debe ser mayor que cero.';

function createEmptyLine(): OrderLineState {
  return { productId: '', quantity: '1', unitPrice: '' };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isOrderStatus(value: unknown): value is OrderStatus {
  return value === 'PENDING' || value === 'CONFIRMED' || value === 'CANCELLED';
}

function readStatus(value: unknown): OrderStatus {
  return isOrderStatus(value) ? value : 'PENDING';
}

function toInputString(value: unknown, fallback: string): string {
  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  return fallback;
}

function mapUnknownItems(value: unknown): OrderLineState[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => {
    const record = isRecord(item) ? item : {};

    return {
      productId: typeof record.productId === 'string' ? record.productId : '',
      quantity: toInputString(record.quantity, '1'),
      unitPrice: toInputString(record.unitPrice, ''),
    };
  });
}

function buildStateFromOrder(order: Order): OrderFormState {
  return {
    customerName: order.customerName,
    items: mapUnknownItems(order.items),
    status: readStatus(order.status),
  };
}

function buildStateFromInitialValues(
  initialValues: OrderFormValues | Order | CreateOrderInput,
  isEditing: boolean,
): OrderFormState {
  const record = initialValues as unknown as Record<string, unknown>;
  const items = mapUnknownItems(record.items);
  const hasSourceItems = Array.isArray(record.items);

  let resolvedItems: OrderLineState[];

  if (items.length > 0) {
    resolvedItems = items;
  } else if (hasSourceItems && isEditing) {
    resolvedItems = [];
  } else {
    resolvedItems = [createEmptyLine()];
  }

  return {
    customerName: typeof record.customerName === 'string' ? record.customerName : '',
    items: resolvedItems,
    status: readStatus(record.status),
  };
}

function buildInitialFormState(
  order: Order | null,
  initialValues: OrderFormValues | Order | CreateOrderInput | null,
  isEditing: boolean,
): OrderFormState {
  if (order !== null) {
    return buildStateFromOrder(order);
  }

  if (initialValues !== null) {
    return buildStateFromInitialValues(initialValues, isEditing);
  }

  return {
    customerName: '',
    items: [createEmptyLine()],
    status: 'PENDING',
  };
}

function createResetSignature(
  order: Order | null,
  initialValues: OrderFormValues | Order | CreateOrderInput | null,
  isEditing: boolean,
): string {
  try {
    return JSON.stringify({ order, initialValues, isEditing });
  } catch {
    return [isEditing ? 'edit' : 'create', order?.orderId ?? '', order?.updatedAt ?? ''].join('|');
  }
}

function parseNumericInput(value: string): number {
  const normalizedValue = value.trim().replace(',', '.');

  if (normalizedValue.length === 0) {
    return Number.NaN;
  }

  const parsedValue = Number(normalizedValue);

  return Number.isFinite(parsedValue) ? parsedValue : Number.NaN;
}

function buildOrderItemInputs(items: readonly OrderLineState[]): OrderInputItem[] {
  return items.map((item) => ({
    productId: item.productId,
    quantity: parseNumericInput(item.quantity),
    unitPrice: parseNumericInput(item.unitPrice),
  }));
}

function normalizeItemErrors(
  source: readonly OrderFormLineErrors[] | undefined,
  lineCount: number,
): OrderFormLineErrors[] {
  const normalized: OrderFormLineErrors[] = Array.from({ length: lineCount }, () => ({}));

  if (source === undefined) {
    return normalized;
  }

  const limit = Math.min(lineCount, source.length);

  for (let index = 0; index < limit; index += 1) {
    const sourceErrors = source[index];

    if (sourceErrors === undefined) {
      continue;
    }

    const targetErrors: OrderFormLineErrors = {};

    if (sourceErrors.productId !== undefined) {
      targetErrors.productId = sourceErrors.productId;
    }

    if (sourceErrors.quantity !== undefined) {
      targetErrors.quantity = sourceErrors.quantity;
    }

    if (sourceErrors.unitPrice !== undefined) {
      targetErrors.unitPrice = sourceErrors.unitPrice;
    }

    normalized[index] = targetErrors;
  }

  return normalized;
}

function normalizeValidationErrors(
  source: CreateOrderInputErrors | UpdateOrderInputErrors,
  lineCount: number,
): NormalizedFormErrors {
  return {
    customerName: source.customerName,
    items: source.items,
    status: 'status' in source && typeof source.status === 'string' ? source.status : undefined,
    itemErrors: normalizeItemErrors(source.itemErrors, lineCount),
  };
}

function updateItemErrors(
  current: NormalizedFormErrors,
  index: number,
  field: keyof OrderFormLineErrors,
  message: string | undefined,
): NormalizedFormErrors {
  const nextLength = Math.max(current.itemErrors.length, index + 1);
  const itemErrors: OrderFormLineErrors[] = Array.from(
    { length: nextLength },
    (_, lineIndex) => ({ ...(current.itemErrors[lineIndex] ?? {}) }),
  );
  const nextLineErrors: OrderFormLineErrors = { ...(itemErrors[index] ?? {}) };

  if (message === undefined) {
    delete nextLineErrors[field];
  } else {
    nextLineErrors[field] = message;
  }

  itemErrors[index] = nextLineErrors;

  return { ...current, itemErrors };
}

function countVisibleErrors(errors: NormalizedFormErrors): number {
  let count = 0;

  if (errors.customerName !== undefined) {
    count += 1;
  }

  if (errors.items !== undefined) {
    count += 1;
  }

  if (errors.status !== undefined) {
    count += 1;
  }

  for (const lineErrors of errors.itemErrors) {
    count += Object.values(lineErrors).filter(
      (message) => typeof message === 'string' && message.length > 0,
    ).length;
  }

  return count;
}

function validateCustomerName(value: string): string | undefined {
  return value.trim().length < 2 ? CUSTOMER_NAME_ERROR : undefined;
}

function validateLineField(line: OrderLineState, field: EditableLineField): string | undefined {
  if (field === 'productId') {
    return line.productId.trim().length === 0 ? PRODUCT_ID_ERROR : undefined;
  }

  if (field === 'quantity') {
    const quantity = parseNumericInput(line.quantity);

    return line.quantity.trim().length === 0 || !Number.isInteger(quantity) || quantity < 1
      ? QUANTITY_ERROR
      : undefined;
  }

  const unitPrice = parseNumericInput(line.unitPrice);

  return line.unitPrice.trim().length === 0 || !Number.isFinite(unitPrice) || unitPrice <= 0
    ? UNIT_PRICE_ERROR
    : undefined;
}

function normalizeMessage(value: string | null | undefined): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmedValue = value.trim();

  return trimmedValue.length > 0 ? trimmedValue : null;
}

function toErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim().length > 0) {
    return error;
  }

  return 'No fue posible guardar la orden. Inténtalo nuevamente.';
}

function resolveSubmitCallback(props: OrderFormProps, isEditing: boolean): OrderFormCallback | undefined {
  const candidates: Array<OrderFormCallback | undefined> = isEditing
    ? [
        props.onUpdateOrder,
        props.onUpdate,
        props.onSubmitOrder,
        props.onSubmit,
        props.onSave,
        props.onSuccess,
        props.onSaved,
      ]
    : [
        props.onCreateOrder,
        props.onCreate,
        props.onSubmitOrder,
        props.onSubmit,
        props.onSave,
        props.onSuccess,
        props.onSaved,
      ];

  return candidates.find(
    (candidate): candidate is OrderFormCallback => typeof candidate === 'function',
  );
}

function firstErrorSelector(errors: NormalizedFormErrors): string | null {
  if (errors.customerName !== undefined) {
    return '[data-field="customerName"]';
  }

  for (let index = 0; index < errors.itemErrors.length; index += 1) {
    const lineErrors = errors.itemErrors[index];

    if (lineErrors.productId !== undefined) {
      return `[data-field="items.${index}.productId"]`;
    }

    if (lineErrors.quantity !== undefined) {
      return `[data-field="items.${index}.quantity"]`;
    }

    if (lineErrors.unitPrice !== undefined) {
      return `[data-field="items.${index}.unitPrice"]`;
    }
  }

  if (errors.items !== undefined) {
    return '[data-order-form-add-line]';
  }

  if (errors.status !== undefined) {
    return '[data-field="status"]';
  }

  return null;
}

export function OrderForm(props: OrderFormProps): ReactElement {
  throw new Error('TODO(reto): OrderForm');
}

export default OrderForm;