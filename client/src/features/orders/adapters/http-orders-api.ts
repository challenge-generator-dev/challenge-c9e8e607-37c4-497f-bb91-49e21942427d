import { API_BASE_URL } from '../../../config/api-config';
import type { CreateOrderInput } from '../model/create-order-input';
import {
  isDeleteOrderResult,
  type DeleteOrderResult,
} from '../model/delete-order-result';
import type { Order, OrderItem } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import type {
  OrdersApi,
  RuntimeCheck,
  RuntimeStatus,
} from '../ports/orders-api';
import { OrdersApiError } from './orders-api-error';

export type { RuntimeCheck, RuntimeStatus } from '../ports/orders-api';

export const DEFAULT_ORDERS_API_TIMEOUT_MS = 10_000;

const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export interface HttpOrdersApiOptions {
  readonly baseUrl?: string;
  readonly timeoutMs?: number;
  readonly fetchImpl?: typeof fetch;
}

function joinUrl(baseUrl: string, path: string): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}

function normalizeTimeout(timeoutMs: number | undefined): number {
  if (
    timeoutMs === undefined ||
    !Number.isFinite(timeoutMs) ||
    timeoutMs <= 0
  ) {
    return DEFAULT_ORDERS_API_TIMEOUT_MS;
  }

  return Math.floor(timeoutMs);
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as { name?: unknown }).name === 'AbortError'
  );
}

function isOrderStatus(value: unknown): boolean {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.productId === 'string' &&
    typeof candidate.quantity === 'number' &&
    Number.isFinite(candidate.quantity) &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice)
  );
}

function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.orderId === 'string' &&
    typeof candidate.customerName === 'string' &&
    Array.isArray(candidate.items) &&
    candidate.items.every(isOrderItem) &&
    isOrderStatus(candidate.status) &&
    typeof candidate.total === 'number' &&
    Number.isFinite(candidate.total) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

function isRuntimeCheck(value: unknown): value is RuntimeCheck {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    (candidate.status === 'UP' || candidate.status === 'DOWN') &&
    (candidate.detail === undefined || typeof candidate.detail === 'string')
  );
}

function isRuntimeStatus(value: unknown): value is RuntimeStatus {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    (candidate.status === 'READY' || candidate.status === 'NOT_READY') &&
    Array.isArray(candidate.checks) &&
    candidate.checks.every(isRuntimeCheck) &&
    typeof candidate.timestamp === 'string'
  );
}

function describeHttpStatus(status: number): string {
  switch (status) {
    case 400:
      return 'La solicitud enviada al servicio de órdenes no es válida.';
    case 401:
      return 'La sesión no está autorizada para gestionar órdenes.';
    case 403:
      return 'No tienes permisos para gestionar órdenes.';
    case 404:
      return 'La orden solicitada no existe o ya no está disponible.';
    case 409:
      return 'La operación entra en conflicto con el estado actual de la orden.';
    case 422:
      return 'Los datos de la orden no superaron la validación del servicio.';
    default:
      if (status >= 500) {
        return 'El servicio de órdenes no está disponible en este momento.';
      }

      return `El servicio de órdenes respondió con un estado inesperado (${status}).`;
  }
}

function extractServerMessage(payload: unknown): string | null {
  if (typeof payload !== 'object' || payload === null) {
    return null;
  }

  const candidate = payload as Record<string, unknown>;

  return typeof candidate.message === 'string' &&
    candidate.message.trim().length > 0
    ? candidate.message.trim()
    : null;
}

function createHttpError(
  status: number,
  payload: unknown,
  url: string,
): OrdersApiError {
  const serverMessage = extractServerMessage(payload);
  const message = serverMessage ?? describeHttpStatus(status);

  return OrdersApiError.fromHttpStatus(status, message, { url, body: payload });
}

function createInvalidResponseError(
  operation: string,
  payload: unknown,
): OrdersApiError {
  return OrdersApiError.unexpectedResponse(
    `El servicio de órdenes devolvió una respuesta inválida al ${operation}.`,
    payload,
  );
}

export class HttpOrdersApi implements OrdersApi {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch | undefined;

  constructor(options: HttpOrdersApiOptions = {}) {
    this.baseUrl = options.baseUrl ?? API_BASE_URL;
    this.timeoutMs = normalizeTimeout(options.timeoutMs);

    const runtimeFetch = globalThis.fetch;
    this.fetchImpl =
      options.fetchImpl ??
      (typeof runtimeFetch === 'function'
        ? runtimeFetch.bind(globalThis)
        : undefined);
  }

  async getHealth(): Promise<RuntimeStatus> {
    const payload = await this.request<unknown>('/health', { method: 'GET' });

    if (!isRuntimeStatus(payload)) {
      throw createInvalidResponseError('consultar el estado del servicio', payload);
    }

    return payload;
  }

  async listOrders(): Promise<Order[]> {
    const payload = await this.request<unknown>('/orders', { method: 'GET' });

    if (!Array.isArray(payload) || !payload.every(isOrder)) {
      throw createInvalidResponseError('listar las órdenes', payload);
    }

    return payload;
  }

  async getOrder(orderId: string): Promise<Order> {
    const payload = await this.request<unknown>(
      `/orders/${this.encodeOrderId(orderId)}`,
      { method: 'GET' },
    );

    if (!isOrder(payload)) {
      throw createInvalidResponseError('consultar la orden', payload);
    }

    return payload;
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    const payload = await this.request<unknown>('/orders', {
      method: 'POST',
      body: JSON.stringify(input),
    });

    if (!isOrder(payload)) {
      throw createInvalidResponseError('crear la orden', payload);
    }

    return payload;
  }

  async updateOrder(
    orderId: string,
    input: UpdateOrderInput,
  ): Promise<Order> {
    const payload = await this.request<unknown>(
      `/orders/${this.encodeOrderId(orderId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(input),
      },
    );

    if (!isOrder(payload)) {
      throw createInvalidResponseError('actualizar la orden', payload);
    }

    return payload;
  }

  async deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    const payload = await this.request<unknown>(
      `/orders/${this.encodeOrderId(orderId)}`,
      { method: 'DELETE' },
    );

    if (payload === undefined) {
      return { orderId, deleted: true };
    }

    if (!isDeleteOrderResult(payload)) {
      throw createInvalidResponseError('eliminar la orden', payload);
    }

    return payload;
  }

  private encodeOrderId(orderId: string): string {
    const trimmedOrderId = orderId.trim();

    if (trimmedOrderId.length === 0) {
      throw new OrdersApiError('El identificador de la orden es obligatorio.', 400);
    }

    return encodeURIComponent(trimmedOrderId);
  }

  private async request<TResponse>(
    path: string,
    init: RequestInit,
  ): Promise<TResponse> {
    const url = joinUrl(this.baseUrl, path);

    if (this.fetchImpl === undefined) {
      throw new OrdersApiError(
        'Este entorno no dispone de un cliente HTTP para contactar el servicio de órdenes.',
      );
    }

    const controller = new AbortController();
    const timeoutId: ReturnType<typeof setTimeout> = setTimeout(
      () => controller.abort(),
      this.timeoutMs,
    );
    const headers: Record<string, string> = {
      Accept: 'application/json',
    };

    if (init.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }

    let response: Response;

    try {
      response = await this.fetchImpl(url, {
        ...init,
        headers,
        signal: controller.signal,
      });
    } catch (error) {
      throw this.toTransportError(error, url);
    } finally {
      clearTimeout(timeoutId);
    }

    const payload = await this.readPayload(response, url);

    if (!response.ok) {
      throw createHttpError(response.status, payload, url);
    }

    return payload as TResponse;
  }

  private async readPayload(
    response: Response,
    url: string,
  ): Promise<unknown> {
    let rawBody: string;

    try {
      rawBody = await response.text();
    } catch (error) {
      throw this.toTransportError(error, url);
    }

    if (rawBody.trim().length === 0) {
      return undefined;
    }

    try {
      return JSON.parse(rawBody) as unknown;
    } catch {
      if (response.ok) {
        throw OrdersApiError.unexpectedResponse(
          'El servicio de órdenes devolvió una respuesta que no es JSON válido.',
          { url, body: rawBody },
        );
      }

      return rawBody;
    }
  }

  private toTransportError(error: unknown, url: string): OrdersApiError {
    if (isAbortError(error)) {
      return OrdersApiError.timeout(this.timeoutMs, { url, cause: error });
    }

    if (error instanceof TypeError) {
      return OrdersApiError.network({ url, cause: error });
    }

    return OrdersApiError.network({ url, cause: error });
  }
}

export function createHttpOrdersApi(
  options?: HttpOrdersApiOptions,
): OrdersApi {
  return new HttpOrdersApi(options);
}

export const httpOrdersApi = new HttpOrdersApi();
export const ordersApi = httpOrdersApi;

export default httpOrdersApi;