const UNEXPECTED_ERROR_MESSAGE = 'Ha ocurrido un error inesperado';

export const getErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : UNEXPECTED_ERROR_MESSAGE;
