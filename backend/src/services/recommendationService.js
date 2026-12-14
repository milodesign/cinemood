import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { parseEmotion } from '../validators/movieValidator.js';
import { buildFallbackReflection } from '../ai/fallbackReflection.js';

const REFLECTION_SOURCE = Object.freeze({ AI: 'ai', FALLBACK: 'fallback' });

const pickRandomItem = (items, random) => items[Math.floor(random() * items.length)];

// `reflectionGenerator` puede ser null (sin clave de IA): entonces siempre se usa la alternativa.
// `random` se inyecta para poder fijar el resultado en las pruebas.
export const createRecommendationService = ({
  movieRepository,
  reflectionGenerator,
  random = Math.random,
}) => {
  const generateReflection = async ({ movie, emotion }) => {
    if (!reflectionGenerator) {
      return { ...buildFallbackReflection({ movie, emotion }), source: REFLECTION_SOURCE.FALLBACK };
    }

    try {
      const reflection = await reflectionGenerator.generate({ movie, emotion });
      return { ...reflection, source: REFLECTION_SOURCE.AI };
    } catch (error) {
      // El usuario recibe igualmente una respuesta; el error queda registrado para revisarlo.
      console.warn(`La IA no respondió, se usa la respuesta alternativa: ${error.message}`);
      return { ...buildFallbackReflection({ movie, emotion }), source: REFLECTION_SOURCE.FALLBACK };
    }
  };

  const recommend = async (rawEmotion) => {
    const emotion = parseEmotion(rawEmotion);

    // La película sale siempre del catálogo: la IA nunca elige ni inventa títulos.
    const movies = await movieRepository.findByEmotion(emotion);
    if (movies.length === 0) {
      throw new HttpError(
        HTTP_STATUS.NOT_FOUND,
        `Todavía no tenemos películas para cuando te sientes «${emotion}»`,
      );
    }

    const movie = pickRandomItem(movies, random);
    const reflection = await generateReflection({ movie, emotion });

    return { emotion, movie, ...reflection };
  };

  return { recommend };
};
