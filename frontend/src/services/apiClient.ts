import { env } from '../config/env';

const NO_CONTENT_STATUS = 204;
const NETWORK_ERROR_STATUS = 0;
const NETWORK_ERROR_MESSAGE = 'No se pudo conectar con el servidor. ¿Está arrancado el backend?';
const UNEXPECTED_ERROR_MESSAGE = 'Ha ocurrido un error inesperado';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
}

interface ErrorResponse {
  error?: string;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const sendRequest = async (url: string, init: RequestInit): Promise<Response> => {
  try {
    return await fetch(url, init);
  } catch {
    throw new ApiError(NETWORK_ERROR_STATUS, NETWORK_ERROR_MESSAGE);
  }
};

const readErrorMessage = async (response: Response): Promise<string> => {
  try {
    const body = (await response.json()) as ErrorResponse;
    return body.error ?? UNEXPECTED_ERROR_MESSAGE;
  } catch {
    return UNEXPECTED_ERROR_MESSAGE;
  }
};

export const apiRequest = async <T>(
  path: string,
  { method = 'GET', body }: RequestOptions = {},
): Promise<T> => {
  const response = await sendRequest(`${env.apiUrl}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!response.ok) {
    throw new ApiError(response.status, await readErrorMessage(response));
  }

  if (response.status === NO_CONTENT_STATUS) {
    return undefined as T;
  }

  return (await response.json()) as T;
};
