import { Router } from 'express';

export const createRecommendationRouter = ({ recommendationController, authMiddleware }) => {
  const router = Router();

  // Recibir recomendaciones requiere iniciar sesión, con cualquier rol (REQ-AUTH-01).
  router.get('/', authMiddleware.authenticate, recommendationController.recommend);

  return router;
};
