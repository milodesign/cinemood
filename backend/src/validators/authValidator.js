import { isNonEmptyString, isPlainObject, throwBadRequest } from './validationHelpers.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MIN_PASSWORD_LENGTH = 8;
// bcrypt solo tiene en cuenta los primeros 72 bytes de la contraseña.
const MAX_PASSWORD_LENGTH = 72;

const normalizeEmail = (email) => email.trim().toLowerCase();

const isValidEmail = (value) => isNonEmptyString(value) && EMAIL_PATTERN.test(value.trim());

const isValidPassword = (value) =>
  typeof value === 'string' &&
  value.length >= MIN_PASSWORD_LENGTH &&
  value.length <= MAX_PASSWORD_LENGTH;

const ensureObject = (data) => {
  if (!isPlainObject(data)) throwBadRequest('Se esperaba un objeto JSON en el cuerpo de la petición');
};

const collectRegisterErrors = ({ name, email, password }) => {
  const errors = [];

  if (!isNonEmptyString(name) || name.trim().length > MAX_NAME_LENGTH) {
    errors.push(`el nombre es obligatorio (máximo ${MAX_NAME_LENGTH} caracteres)`);
  }
  if (!isValidEmail(email)) errors.push('el email no es válido');
  if (!isValidPassword(password)) {
    errors.push(
      `la contraseña debe tener entre ${MIN_PASSWORD_LENGTH} y ${MAX_PASSWORD_LENGTH} caracteres`,
    );
  }

  return errors;
};

// Solo se devuelven los campos permitidos: un `role` enviado por el cliente se descarta (REQ-AUTH-03).
export const validateRegisterData = (data) => {
  ensureObject(data);

  const errors = collectRegisterErrors(data);
  if (errors.length > 0) throwBadRequest(`Datos de registro no válidos: ${errors.join('; ')}`);

  return {
    name: data.name.trim(),
    email: normalizeEmail(data.email),
    password: data.password,
  };
};

// En el login no se comprueba la longitud mínima: solo que lleguen los dos campos.
// Si los datos no coinciden, el servicio responde con un mensaje genérico.
export const validateLoginData = (data) => {
  ensureObject(data);

  if (!isValidEmail(data.email) || !isNonEmptyString(data.password)) {
    throwBadRequest('Introduce un email válido y tu contraseña');
  }

  return { email: normalizeEmail(data.email), password: data.password };
};
