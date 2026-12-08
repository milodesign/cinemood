import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { validateLoginData, validateRegisterData } from '../validators/authValidator.js';

const EMAIL_ALREADY_REGISTERED_MESSAGE = 'Ya existe una cuenta con ese email';
// Mismo mensaje si falla el email o la contraseña, para no revelar qué emails están registrados.
const INVALID_CREDENTIALS_MESSAGE = 'Email o contraseña incorrectos';

const toPublicUser = ({ id, name, email, role }) => ({ id, name, email, role });

export const createAuthService = ({ userRepository, passwordHasher, tokenService }) => {
  const register = async (data) => {
    const { name, email, password } = validateRegisterData(data);

    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) throw new HttpError(HTTP_STATUS.CONFLICT, EMAIL_ALREADY_REGISTERED_MESSAGE);

    const passwordHash = await passwordHasher.hash(password);

    // No se envía `role`: la base de datos asigna USER por defecto (REQ-AUTH-02).
    return userRepository.create({ name, email, passwordHash });
  };

  const login = async (data) => {
    const { email, password } = validateLoginData(data);

    const user = await userRepository.findByEmail(email);
    const isPasswordCorrect = user && (await passwordHasher.compare(password, user.passwordHash));
    if (!isPasswordCorrect) {
      throw new HttpError(HTTP_STATUS.UNAUTHORIZED, INVALID_CREDENTIALS_MESSAGE);
    }

    return { token: tokenService.sign(user), user: toPublicUser(user) };
  };

  return { register, login };
};
