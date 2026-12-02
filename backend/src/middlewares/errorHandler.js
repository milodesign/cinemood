import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

const INVALID_JSON_ERROR_TYPE = 'entity.parse.failed';

export const notFoundHandler = (req, res, next) => {
  next(new HttpError(HTTP_STATUS.NOT_FOUND, 'Ruta no encontrada'));
};

// Express reconoce un middleware de errores porque recibe 4 parámetros,
// por eso `next` debe estar aunque no se use.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.type === INVALID_JSON_ERROR_TYPE) {
    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ error: 'El cuerpo de la petición no es un JSON válido' });
  }

  console.error(err);
  return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ error: 'Error interno del servidor' });
};
