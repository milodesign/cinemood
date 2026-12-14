import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';
import { prisma } from './db/prismaClient.js';
import { createPrismaMovieRepository } from './repositories/prismaMovieRepository.js';
import { createMovieService } from './services/movieService.js';
import { createMovieController } from './controllers/movieController.js';
import { createMovieRouter } from './routes/movieRoutes.js';
import { passwordHasher } from './security/passwordHasher.js';
import { createTokenService } from './security/tokenService.js';
import { createPrismaUserRepository } from './repositories/prismaUserRepository.js';
import { createAuthService } from './services/authService.js';
import { createAuthController } from './controllers/authController.js';
import { createAuthRouter } from './routes/authRoutes.js';
import { createAuthMiddleware } from './middlewares/authMiddleware.js';
import { createGroqReflectionGenerator } from './ai/groqReflectionGenerator.js';
import { createRecommendationService } from './services/recommendationService.js';
import { createRecommendationController } from './controllers/recommendationController.js';
import { createRecommendationRouter } from './routes/recommendationRoutes.js';

// Composición de dependencias: el único lugar donde se decide qué repositorio se usa.
const movieRepository = createPrismaMovieRepository(prisma);
const movieService = createMovieService({ movieRepository });
const movieController = createMovieController({ movieService });

const userRepository = createPrismaUserRepository(prisma);
const tokenService = createTokenService({ secret: env.jwtSecret, expiresIn: env.jwtExpiresIn });
const authService = createAuthService({ userRepository, passwordHasher, tokenService });
const authController = createAuthController({ authService });
const authMiddleware = createAuthMiddleware({ tokenService });

// Sin clave de Groq no se crea el generador y las recomendaciones usan la respuesta alternativa.
const reflectionGenerator = env.groqApiKey
  ? createGroqReflectionGenerator({ apiKey: env.groqApiKey, model: env.groqModel })
  : null;
const recommendationService = createRecommendationService({ movieRepository, reflectionGenerator });
const recommendationController = createRecommendationController({ recommendationService });

const app = express();

app.use(cors({ origin: env.corsOrigins }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'cinemood-backend',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', createAuthRouter({ authController }));
app.use('/api/movies', createMovieRouter({ movieController, authMiddleware }));
app.use(
  '/api/recommendations',
  createRecommendationRouter({ recommendationController, authMiddleware }),
);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
