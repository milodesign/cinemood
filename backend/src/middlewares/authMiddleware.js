import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

const BEARER_PREFIX = 'Bearer ';

const extractBearerToken = (authorizationHeader = '') =>
  authorizationHeader.startsWith(BEARER_PREFIX)
    ? authorizationHeader.slice(BEARER_PREFIX.length)
    : null;

export const createAuthMiddleware = ({ tokenService }) => {
  // 401: no sabemos quién eres (falta el token o no es válido).
  const authenticate = (req, res, next) => {
    const token = extractBearerToken(req.headers.authorization);
    const session = token ? tokenService.verify(token) : null;

    if (!session) throw new HttpError(HTTP_STATUS.UNAUTHORIZED, 'Necesitas iniciar sesión');

    req.user = session;
    next();
  };

  // 403: sabemos quién eres, pero tu rol no tiene permiso. Se usa siempre después de authenticate.
  const authorize =
    (...allowedRoles) =>
    (req, res, next) => {
      if (!allowedRoles.includes(req.user?.role)) {
        throw new HttpError(HTTP_STATUS.FORBIDDEN, 'No tienes permiso para realizar esta acción');
      }
      next();
    };

  return { authenticate, authorize };
};
