export type OrdersApiErrorCode =
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'UNEXPECTED_RESPONSE'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'SERVER_ERROR'
  | 'UNKNOWN';

export interface OrdersApiErrorOptions {
  readonly code: OrdersApiErrorCode;
  readonly message?: string;
  readonly httpStatus?: number;
  readonly cause?: unknown;
}

const ORDERS_API_ERROR_CODES: readonly OrdersApiErrorCode[] = [
  'NETWORK_ERROR',
  'TIMEOUT',
  'UNEXPECTED_RESPONSE',
  'VALIDATION_ERROR',
  'NOT_FOUND',
  'CONFLICT',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'SERVER_ERROR',
  'UNKNOWN',
];

const HTTP_STATUS_ERROR_CODES: Readonly<Record<number, OrdersApiErrorCode>> = {
  400: 'VALIDATION_ERROR',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  409: 'CONFLICT',
  422: 'VALIDATION_ERROR',
};

const DEFAULT_ERROR_MESSAGES: Readonly<Record<OrdersApiErrorCode, string>> = {
  NETWORK_ERROR: 'No fue posible comunicarse con el servicio de órdenes.',
  TIMEOUT: 'El servicio de órdenes tardó demasiado en responder.',
  UNEXPECTED_RESPONSE:
    'El servicio de órdenes devolvió una respuesta inesperada.',
  VALIDATION_ERROR: 'La orden enviada no es válida.',
  NOT_FOUND: 'La orden solicitada no existe.',
  CONFLICT:
    'La orden cambió en el servidor. Recarga la información e inténtalo de nuevo.',
  UNAUTHORIZED: 'La sesión no está autorizada para operar órdenes.',
  FORBIDDEN: 'No tienes permisos para operar órdenes.',
  SERVER_ERROR: 'El servicio de órdenes no está disponible en este momento.',
  UNKNOWN: 'Ocurrió un error inesperado al operar la orden.',
};

function isOrdersApiErrorCode(value: string): value is OrdersApiErrorCode {
  return (ORDERS_API_ERROR_CODES as readonly string[]).includes(value);
}

export function resolveOrdersApiErrorCode(
  httpStatus: number,
): OrdersApiErrorCode {
  const knownCode = HTTP_STATUS_ERROR_CODES[httpStatus];

  if (knownCode !== undefined) {
    return knownCode;
  }

  if (httpStatus >= 500) {
    return 'SERVER_ERROR';
  }

  if (httpStatus >= 400) {
    return 'VALIDATION_ERROR';
  }

  return 'UNKNOWN';
}

function normalizeOrdersApiErrorOptions(
  first: OrdersApiErrorOptions | OrdersApiErrorCode | string,
  second?: string | number,
  third?: number,
): OrdersApiErrorOptions {
  if (typeof first !== 'string') {
    return first;
  }

  if (isOrdersApiErrorCode(first)) {
    return {
      code: first,
      message: typeof second === 'string' ? second : undefined,
      httpStatus: typeof third === 'number' ? third : undefined,
    };
  }

  const httpStatus = typeof second === 'number' ? second : undefined;

  return {
    code:
      httpStatus !== undefined
        ? resolveOrdersApiErrorCode(httpStatus)
        : 'UNKNOWN',
    message: first,
    httpStatus,
  };
}

/**
 * Error recuperable de la capa de acceso a órdenes.
 */
export class OrdersApiError extends Error {
  readonly code: OrdersApiErrorCode;
  readonly status: number | null;
  readonly httpStatus: number | null;
  readonly recoverable: boolean;
  readonly cause: unknown;

  constructor(options: OrdersApiErrorOptions);
  constructor(
    code: OrdersApiErrorCode,
    message?: string,
    httpStatus?: number,
  );
  constructor(message: string, httpStatus?: number);
  constructor(
    first: OrdersApiErrorOptions | OrdersApiErrorCode | string,
    second?: string | number,
    third?: number,
  ) {
    const options = normalizeOrdersApiErrorOptions(first, second, third);

    super(options.message ?? DEFAULT_ERROR_MESSAGES[options.code]);

    this.name = 'OrdersApiError';
    this.code = options.code;
    this.status = options.httpStatus ?? null;
    this.httpStatus = options.httpStatus ?? null;
    this.recoverable = true;
    this.cause = options.cause;

    Object.setPrototypeOf(this, OrdersApiError.prototype);
  }

  static fromHttpStatus(
    httpStatus: number,
    message?: string,
    cause?: unknown,
  ): OrdersApiError {
    return new OrdersApiError({
      code: resolveOrdersApiErrorCode(httpStatus),
      message,
      httpStatus,
      cause,
    });
  }

  static fromStatus(
    httpStatus: number,
    message?: string,
    cause?: unknown,
  ): OrdersApiError {
    return OrdersApiError.fromHttpStatus(httpStatus, message, cause);
  }

  static network(cause?: unknown): OrdersApiError {
    return new OrdersApiError({ code: 'NETWORK_ERROR', cause });
  }

  static timeout(timeoutMs: number, cause?: unknown): OrdersApiError {
    return new OrdersApiError({
      code: 'TIMEOUT',
      message: `El servicio de órdenes no respondió en ${timeoutMs} ms.`,
      cause,
    });
  }

  static unexpectedResponse(
    detail?: string,
    cause?: unknown,
  ): OrdersApiError {
    const message =
      detail !== undefined && detail.trim().length > 0
        ? `${DEFAULT_ERROR_MESSAGES.UNEXPECTED_RESPONSE} ${detail.trim()}`
        : undefined;

    return new OrdersApiError({
      code: 'UNEXPECTED_RESPONSE',
      message,
      cause,
    });
  }

  toUserMessage(): string {
    return this.message;
  }
}

export function isOrdersApiError(value: unknown): value is OrdersApiError {
  return value instanceof OrdersApiError;
}

export function toOrdersApiError(
  caught: unknown,
  fallbackMessage?: string,
): OrdersApiError {
  if (isOrdersApiError(caught)) {
    return caught;
  }

  if (caught instanceof Error) {
    const message =
      caught.message.trim().length > 0 ? caught.message : fallbackMessage;

    return new OrdersApiError({
      code: 'UNKNOWN',
      message,
      cause: caught,
    });
  }

  return new OrdersApiError({
    code: 'UNKNOWN',
    message: fallbackMessage,
    cause: caught,
  });
}

export function resolveOrdersApiErrorMessage(
  caught: unknown,
  fallbackMessage: string = DEFAULT_ERROR_MESSAGES.UNKNOWN,
): string {
  return toOrdersApiError(caught, fallbackMessage).message;
}