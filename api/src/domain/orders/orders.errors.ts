/** Códigos estables para traducir los errores de dominio a respuestas HTTP. */
export const ORDER_ERROR_CODES = [
  'ORDER_VALIDATION_ERROR',
  'ORDER_NOT_FOUND',
  'ORDER_CONFLICT',
  'ORDER_STORAGE_ERROR',
  'ORDER_INTERNAL_ERROR',
] as const;

export type OrderErrorCode = (typeof ORDER_ERROR_CODES)[number];

export interface OrderErrorOptions {
  readonly cause?: unknown;
  readonly details?: unknown;
  readonly issues?: readonly string[];
}

export interface OrderErrorPayload {
  readonly code: OrderErrorCode;
  readonly message: string;
  readonly details?: unknown;
}

/**
 * Base de los errores de negocio. Conserva el código, el estado HTTP sugerido y
 * los detalles serializables para que el filtro HTTP no dependa de mensajes.
 */
export class OrderDomainError extends Error {
  readonly code: OrderErrorCode;
  readonly httpStatus: number;
  readonly details?: unknown;
  readonly issues: readonly string[];
  readonly cause?: unknown;

  constructor(
    code: OrderErrorCode,
    message: string,
    httpStatus: number,
    options: OrderErrorOptions = {},
  ) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.httpStatus = httpStatus;
    this.details = options.details;
    this.issues = options.issues ? [...options.issues] : [];
    this.cause = options.cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/** Error de entrada: se traduce a 400 y conserva la lista de validaciones. */
export class OrderValidationError extends OrderDomainError {
  constructor(issuesOrMessage: readonly string[] | string, message?: string) {
    const issues = Array.isArray(issuesOrMessage) ? [...issuesOrMessage] : [];
    const resolvedMessage =
      typeof issuesOrMessage === 'string'
        ? issuesOrMessage
        : (message ??
          (issues.length > 0 ? issues.join('; ') : 'La orden no supera las validaciones'));

    super('ORDER_VALIDATION_ERROR', resolvedMessage, 400, { issues });
  }
}

/** Error de ausencia: se traduce a 404 para el identificador consultado. */
export class OrderNotFoundError extends OrderDomainError {
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(
      'ORDER_NOT_FOUND',
      message ?? `No existe una orden con el identificador ${orderId}`,
      404,
      { details: { orderId } },
    );
    this.orderId = orderId;
  }
}

/** Error de conflicto: se traduce a 409 cuando la orden ya existe. */
export class OrderConflictError extends OrderDomainError {
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(
      'ORDER_CONFLICT',
      message ?? `Ya existe una orden con el identificador ${orderId}`,
      409,
      { details: { orderId } },
    );
    this.orderId = orderId;
  }
}

/** Error de almacenamiento: se traduce a 503 sin exponer credenciales. */
export class OrderStorageError extends OrderDomainError {
  constructor(message = 'El almacenamiento de órdenes no está disponible', options: OrderErrorOptions = {}) {
    super('ORDER_STORAGE_ERROR', message, 503, options);
  }
}

/** Error no clasificado del dominio: se traduce a 500. */
export class OrderInternalError extends OrderDomainError {
  constructor(message = 'No fue posible completar la operación de órdenes', options: OrderErrorOptions = {}) {
    super('ORDER_INTERNAL_ERROR', message, 500, options);
  }
}

export function isOrderDomainError(value: unknown): value is OrderDomainError {
  return value instanceof OrderDomainError;
}

export function isOrderNotFoundError(value: unknown): value is OrderNotFoundError {
  return value instanceof OrderNotFoundError;
}

/**
 * Resuelve el estado HTTP de errores propios y de adaptadores que aún usan
 * errores con nombre de infraestructura, sin acoplar el dominio al SDK.
 */
export function resolveOrderErrorHttpStatus(error: unknown): number {
  if (isOrderDomainError(error)) {
    return error.httpStatus;
  }

  const name = error instanceof Error ? error.name : undefined;
  if (name === 'OrderValidationError' || name === 'RuntimeConfigValidationError') {
    return name === 'OrderValidationError' ? 400 : 503;
  }
  if (name === 'OrderNotFoundError') {
    return 404;
  }
  if (name === 'OrderConflictError' || name === 'ConditionalCheckFailedException') {
    return 409;
  }
  if (
    name === 'OrderStorageError' ||
    name === 'RuntimeConfigurationError' ||
    name === 'StorageReadinessError'
  ) {
    return 503;
  }
  return 500;
}

/** Construye una respuesta segura; los errores desconocidos no filtran detalle. */
export function toOrderErrorPayload(error: unknown): OrderErrorPayload {
  if (isOrderDomainError(error)) {
    return {
      code: error.code,
      message: error.message,
      details: error.details ?? (error.issues.length > 0 ? error.issues : undefined),
    };
  }

  return {
    code: 'ORDER_INTERNAL_ERROR',
    message: 'No fue posible completar la operación de órdenes',
  };
}