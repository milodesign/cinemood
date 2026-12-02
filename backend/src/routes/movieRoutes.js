import { Router } from 'express';

export const createMovieRouter = ({ movieController }) => {
  const router = Router();

  router.get('/', movieController.getAll);
  router.get('/:id', movieController.getById);
  router.post('/', movieController.create);
  router.put('/:id', movieController.update);
  router.delete('/:id', movieController.remove);

  return router;
};
