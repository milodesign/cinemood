import { HTTP_STATUS } from '../constants/httpStatus.js';

export const createAuthController = ({ authService }) => {
  const register = async (req, res) => {
    const user = await authService.register(req.body);
    res.status(HTTP_STATUS.CREATED).json(user);
  };

  return { register };
};
