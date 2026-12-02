import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';
import { seedMovies } from './data/movies.seed.js';
import { createInMemoryMovieRepository } from './repositories/inMemoryMovieRepository.js';
import { createMovieService } from './services/movieService.js';
import { createMovieController } from './controllers/movieController.js';
import { createMovieRouter } from './routes/movieRoutes.js';

// Composición de dependencias: el único lugar donde se decide qué repositorio se usa.
const movieRepository = createInMemoryMovieRepository(seedMovies);
const movieService = createMovieService({ movieRepository });
const movieController = createMovieController({ movieService });

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'cinemood-backend',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/movies', createMovieRouter({ movieController }));

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
