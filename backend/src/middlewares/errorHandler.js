import { HttpError } from '../errors/HttpError.js';

const NOT_FOUND_STATUS = 404;
const BAD_REQUEST_STATUS = 400;
const INTERNAL_ERROR_STATUS = 500;
const INVALID_JSON_ERROR_TYPE = 'entity.parse.failed';

export const notFoundHandler = (req, res, next) => {
  next(new HttpError(NOT_FOUND_STATUS, 'Ruta no encontrada'));
};

// Express reconoce un middleware de errores porque recibe 4 parámetros,
// por eso `next` debe estar aunque no se use.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.type === INVALID_JSON_ERROR_TYPE) {
    return res.status(BAD_REQUEST_STATUS).json({ error: 'El cuerpo de la petición no es un JSON válido' });
  }

  console.error(err);
  return res.status(INTERNAL_ERROR_STATUS).json({ error: 'Error interno del servidor' });
};
