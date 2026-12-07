import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

const FIRST_FILM_YEAR = 1888;
const MAX_YEARS_AHEAD = 5;
// Valor máximo de una columna Int de PostgreSQL.
const MAX_DATABASE_ID = 2_147_483_647;

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const throwBadRequest = (message) => {
  throw new HttpError(HTTP_STATUS.BAD_REQUEST, message);
};

const collectMovieErrors = ({ title, year, director, synopsis, emotions }) => {
  const errors = [];
  const maxYear = new Date().getFullYear() + MAX_YEARS_AHEAD;

  if (!isNonEmptyString(title)) errors.push('el título es obligatorio');
  if (!isNonEmptyString(director)) errors.push('el director es obligatorio');
  if (!isNonEmptyString(synopsis)) errors.push('la sinopsis es obligatoria');
  if (!Number.isInteger(year) || year < FIRST_FILM_YEAR || year > maxYear) {
    errors.push(`el año debe ser un número entero entre ${FIRST_FILM_YEAR} y ${maxYear}`);
  }
  if (!Array.isArray(emotions) || emotions.length === 0 || !emotions.every(isNonEmptyString)) {
    errors.push('las emociones deben ser una lista con al menos una emoción');
  }

  return errors;
};

const normalizeEmotions = (emotions) => [
  ...new Set(emotions.map((emotion) => emotion.trim().toLowerCase())),
];

export const validateMovieData = (data) => {
  if (!isPlainObject(data)) throwBadRequest('Se esperaba un objeto JSON con los datos de la película');

  const errors = collectMovieErrors(data);
  if (errors.length > 0) throwBadRequest(`Datos de película no válidos: ${errors.join('; ')}`);

  return {
    title: data.title.trim(),
    year: data.year,
    director: data.director.trim(),
    synopsis: data.synopsis.trim(),
    emotions: normalizeEmotions(data.emotions),
  };
};

export const parseMovieId = (rawId) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0 || id > MAX_DATABASE_ID) {
    throwBadRequest('El id de la película debe ser un número entero positivo');
  }
  return id;
};
