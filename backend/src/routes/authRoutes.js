import { Router } from 'express';

export const createAuthRouter = ({ authController }) => {
  const router = Router();

  router.post('/register', authController.register);

  return router;
};
