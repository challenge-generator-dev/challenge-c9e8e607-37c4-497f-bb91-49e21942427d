// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import * as OrdersApiModule from '../ports/orders-api';
import type { Order } from '../model/order';
import type { OrdersApi } from '../ports/orders-api';

export interface UseOrdersOptions {
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
  readonly initialOrders?: readonly Order[];
}

export interface UseOrdersResult {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  reload(): Promise<void>;
}

type OrdersApiSource = OrdersApi | UseOrdersOptions | null;
type ListOrdersMethod = () =>
  | Promise<readonly Order[]>
  | readonly Order[];

const LIST_METHOD_NAMES = [
  'listOrders',
  'list',
  'getOrders',
  'fetchOrders',
  'getAllOrders',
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

function isOptions(
  source: OrdersApiSource | undefined,
): source is UseOrdersOptions {
  if (!isRecord(source)) {
    return false;
  }

  return 'api' in source || 'ordersApi' in source || 'initialOrders' in source;
}

function resolveApi(source: OrdersApiSource | undefined): OrdersApi | null {
  if (isOptions(source)) {
    return (
      source.api ??
      source.ordersApi ??
      configuredOrdersApi ??
      resolveExportedApi()
    );
  }

  return source ?? configuredOrdersApi ?? resolveExportedApi();
}

function findListOrdersMethod(api: OrdersApi): ListOrdersMethod | null {
  const record = api as unknown as Record<string, unknown>;

  for (const methodName of LIST_METHOD_NAMES) {
    const candidate = record[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(api) as ListOrdersMethod;
    }
  }

  return null;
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

function readInitialOrders(
  source: OrdersApiSource | undefined,
  options: UseOrdersOptions | readonly Order[] | undefined,
): Order[] {
  let selected: readonly Order[] | undefined;

  if (Array.isArray(options)) {
    selected = options as readonly Order[];
  } else if (options !== undefined) {
    selected = (options as UseOrdersOptions).initialOrders;
  }

  if (selected === undefined && isOptions(source)) {
    selected = source.initialOrders;
  }

  return selected === undefined ? [] : [...selected];
}

export function useOrders(
  source?: OrdersApiSource,
  options?: UseOrdersOptions | readonly Order[],
): UseOrdersResult {
  throw new Error('TODO(reto): useOrders');
}

export default useOrders;