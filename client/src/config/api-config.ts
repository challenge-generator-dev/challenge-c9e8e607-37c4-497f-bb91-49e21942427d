export const DEFAULT_API_BASE_URL = 'http://localhost:3000';
export const API_REQUEST_TIMEOUT_MS = 15000;

export interface ApiConfig {
  readonly baseUrl: string;
  readonly timeoutMs: number;
}

function normalizeBaseUrl(rawValue: string): string {
  const trimmedValue = rawValue.trim();

  if (!trimmedValue) {
    return DEFAULT_API_BASE_URL;
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(trimmedValue);
  } catch {
    throw new Error(
      `VITE_API_BASE_URL no es una URL válida: "${trimmedValue}".`,
    );
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw new Error(
      'VITE_API_BASE_URL debe usar el protocolo http o https.',
    );
  }

  const normalizedPath = parsedUrl.pathname.replace(/\/+$/, '');
  return `${parsedUrl.origin}${normalizedPath}`;
}

export function resolveApiBaseUrl(): string {
  const rawValue: unknown = import.meta.env.VITE_API_BASE_URL;

  if (typeof rawValue !== 'string' || rawValue.trim().length === 0) {
    return DEFAULT_API_BASE_URL;
  }

  return normalizeBaseUrl(rawValue);
}

export function buildApiUrl(
  path: string,
  baseUrl: string = resolveApiBaseUrl(),
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const normalizedBase = normalizeBaseUrl(baseUrl);

  return `${normalizedBase}${normalizedPath}`;
}

// Base URL resuelta una sola vez al cargar el módulo; los adaptadores HTTP la consumen como valor por defecto.
export const API_BASE_URL: string = resolveApiBaseUrl();

export const apiConfig: ApiConfig = Object.freeze({
  baseUrl: resolveApiBaseUrl(),
  timeoutMs: API_REQUEST_TIMEOUT_MS,
});