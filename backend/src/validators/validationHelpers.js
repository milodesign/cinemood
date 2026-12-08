import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

export const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

export const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export const throwBadRequest = (message) => {
  throw new HttpError(HTTP_STATUS.BAD_REQUEST, message);
};
