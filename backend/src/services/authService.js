import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { validateRegisterData } from '../validators/authValidator.js';

const EMAIL_ALREADY_REGISTERED_MESSAGE = 'Ya existe una cuenta con ese email';

export const createAuthService = ({ userRepository, passwordHasher }) => {
  const register = async (data) => {
    const { name, email, password } = validateRegisterData(data);

    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) throw new HttpError(HTTP_STATUS.CONFLICT, EMAIL_ALREADY_REGISTERED_MESSAGE);

    const passwordHash = await passwordHasher.hash(password);

    // No se envía `role`: la base de datos asigna USER por defecto (REQ-AUTH-02).
    return userRepository.create({ name, email, passwordHash });
  };

  return { register };
};
