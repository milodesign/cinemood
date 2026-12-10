import { Router } from 'express';
import { ROLES } from '../constants/roles.js';

export const createMovieRouter = ({ movieController, authMiddleware }) => {
  const router = Router();
  const requireAdmin = [authMiddleware.authenticate, authMiddleware.authorize(ROLES.ADMIN)];

  // Buscar por emoción requiere iniciar sesión, con cualquier rol (REQ-AUTH-01).
  // Van antes de '/:id': si no, Express tomaría "emotions" o "search" como un id.
  router.get('/emotions', authMiddleware.authenticate, movieController.getEmotions);
  router.get('/search', authMiddleware.authenticate, movieController.searchByEmotion);

  // Consultar el catálogo es público.
  router.get('/', movieController.getAll);
  router.get('/:id', movieController.getById);

  // Gestionar el catálogo es solo para ADMIN (REQ-ROL-02 y REQ-ROL-03).
  router.post('/', ...requireAdmin, movieController.create);
  router.put('/:id', ...requireAdmin, movieController.update);
  router.delete('/:id', ...requireAdmin, movieController.remove);

  return router;
};
