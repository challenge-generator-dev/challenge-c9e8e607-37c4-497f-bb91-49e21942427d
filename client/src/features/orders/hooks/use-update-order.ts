// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import * as OrdersApiModule from '../ports/orders-api';
import type { Order } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import type { OrdersApi } from '../ports/orders-api';

export interface UpdateOrdersCollectionOptions {
  readonly orders?: readonly Order[];
  readonly initialOrders?: readonly Order[];
  readonly setOrders?: (orders: Order[]) => void;
  readonly onOrdersChange?: (orders: Order[]) => void;
  readonly onChange?: (orders: Order[]) => void;
}

export interface UseUpdateOrderOptions extends UpdateOrdersCollectionOptions {
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
}

export interface UseUpdateOrderResult {
  update(id: string, input: UpdateOrderInput): Promise<Order | null>;
  isSaving: boolean;
  error: string | null;
  orders: Order[];
  order: Order | null;
}

export type UpdateOrdersCollectionSource =
  | readonly Order[]
  | Order
  | UpdateOrdersCollectionOptions
  | ((orders: Order[]) => void);

type OrdersApiSource = OrdersApi | UseUpdateOrderOptions | null;
type UpdateOrderMethod = (
  id: string,
  input: UpdateOrderInput,
) => Promise<Order> | Order;

const UPDATE_METHOD_NAMES = [
  'updateOrder',
  'update',
  'replaceOrder',
  'saveOrder',
] as const;

const API_METHOD_NAMES = [
  'createOrder',
  'create',
  'listOrders',
  'list',
  'updateOrder',
  'update',
  'deleteOrder',
  'remove',
  'getHealth',
] as const;

let configuredOrdersApi: OrdersApi | null = null;
let exportedInstance: OrdersApi | null = null;

export function configureOrdersApi(api: OrdersApi | null): void {
  configuredOrdersApi = api;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null
  );
}

function isApiCandidate(value: unknown): value is OrdersApi {
  if (!isRecord(value)) {
    return false;
  }

  return API_METHOD_NAMES.some(
    (methodName) => typeof value[methodName] === 'function',
  );
}

function resolveExportedApi(): OrdersApi | null {
  const moduleExports = OrdersApiModule as unknown as Record<string, unknown>;
  const candidates: unknown[] = [
    moduleExports.ordersApi,
    moduleExports.OrdersApi,
    moduleExports.default,
    moduleExports.api,
    moduleExports.ordersApiClient,
  ];

  for (const candidate of candidates) {
    if (isApiCandidate(candidate)) {
      return candidate;
    }
  }

  for (const candidate of candidates) {
    if (typeof candidate !== 'function') {
      continue;
    }

    try {
      const instance = new (candidate as new () => unknown)();

      if (isApiCandidate(instance)) {
        exportedInstance = instance;
        return instance;
      }
    } catch {
      // El export no es una clase de cliente instanciable sin argumentos.
    }
  }

  if (exportedInstance !== null) {
    return exportedInstance;
  }

  const hasExportedOperations = API_METHOD_NAMES.some(
    (methodName) => typeof moduleExports[methodName] === 'function',
  );

  if (hasExportedOperations) {
    return moduleExports as unknown as OrdersApi;
  }

  const globalRecord = globalThis as Record<string, unknown>;
  const globalCandidate =
    globalRecord.__ORDERS_API__ ?? globalRecord.__ordersApi__;

  return isApiCandidate(globalCandidate) ? globalCandidate : null;
}

function isSourceOptions(
  source: OrdersApiSource | undefined,
): source is UseUpdateOrderOptions {
  if (!isRecord(source)) {
    return false;
  }

  return (
    'api' in source ||
    'ordersApi' in source ||
    'orders' in source ||
    'initialOrders' in source ||
    'setOrders' in source ||
    'onOrdersChange' in source ||
    'onChange' in source
  );
}

function resolveApi(source: OrdersApiSource | undefined): OrdersApi | null {
  if (isSourceOptions(source)) {
    return (
      source.api ??
      source.ordersApi ??
      configuredOrdersApi ??
      resolveExportedApi()
    );
  }

  return source ?? configuredOrdersApi ?? resolveExportedApi();
}

function findUpdateOrderMethod(api: OrdersApi): UpdateOrderMethod | null {
  const record = api as unknown as Record<string, unknown>;

  for (const methodName of UPDATE_METHOD_NAMES) {
    const candidate = record[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(api) as UpdateOrderMethod;
    }
  }

  return null;
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.orderId === 'string' && Array.isArray(value.items);
}

function isCollectionOptions(
  value: unknown,
): value is UpdateOrdersCollectionOptions {
  if (!isRecord(value) || Array.isArray(value) || isOrder(value)) {
    return false;
  }

  return (
    'orders' in value ||
    'initialOrders' in value ||
    'setOrders' in value ||
    'onOrdersChange' in value ||
    'onChange' in value
  );
}

function readCollectionOrders(
  collection: UpdateOrdersCollectionSource | null | undefined,
): Order[] | null {
  if (Array.isArray(collection)) {
    return [...collection];
  }

  if (isOrder(collection)) {
    return [collection];
  }

  if (isCollectionOptions(collection)) {
    const configuredOrders =
      collection.orders ?? collection.initialOrders;

    return configuredOrders === undefined
      ? []
      : [...configuredOrders];
  }

  return null;
}

function readInitialOrders(
  source: OrdersApiSource | undefined,
  collection: UpdateOrdersCollectionSource | null | undefined,
): Order[] {
  const collectionOrders = readCollectionOrders(collection);

  if (collectionOrders !== null) {
    return collectionOrders;
  }

  if (isSourceOptions(source)) {
    const sourceOrders = source.orders ?? source.initialOrders;

    if (sourceOrders !== undefined) {
      return [...sourceOrders];
    }
  }

  return [];
}

function toErrorMessage(caught: unknown, fallback: string): string {
  if (caught instanceof Error && caught.message.trim().length > 0) {
    return caught.message;
  }

  if (typeof caught === 'string' && caught.trim().length > 0) {
    return caught.trim();
  }

  return fallback;
}

export function useUpdateOrder(
  source?: OrdersApiSource,
  collection?: UpdateOrdersCollectionSource | null,
  collectionChange?:
    | UpdateOrdersCollectionOptions
    | ((orders: Order[]) => void)
    | null,
): UseUpdateOrderResult {
  throw new Error('TODO(reto): useUpdateOrder');
}

export default useUpdateOrder;