import { HTTP_STATUS } from '../constants/httpStatus.js';

export const createAuthController = ({ authService }) => {
  const register = async (req, res) => {
    const user = await authService.register(req.body);
    res.status(HTTP_STATUS.CREATED).json(user);
  };

  const login = async (req, res) => {
    const session = await authService.login(req.body);
    res.status(HTTP_STATUS.OK).json(session);
  };

  return { register, login };
};
