import { ChatGroq } from '@langchain/groq';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { z } from 'zod';

// Si la IA tarda más, se cancela y el servicio usa la respuesta alternativa.
const GENERATION_TIMEOUT_MS = 15_000;
// Algo de variedad en las respuestas, sin que dejen de ser coherentes.
const TEMPERATURE = 0.7;

// Estructura obligatoria de la respuesta: LangChain se encarga de que el modelo la cumpla.
const reflectionSchema = z.object({
  explanation: z
    .string()
    .describe('Por qué esta película puede acompañar a alguien con esa emoción. 2 o 3 frases.'),
  reflection: z
    .string()
    .describe('Una enseñanza o reflexión inspirada en la película. 2 a 4 frases.'),
  question: z
    .string()
    .describe('Una sola pregunta abierta e introspectiva dirigida al usuario.'),
});

const SYSTEM_PROMPT = `Eres el guía de CINEMOOD, una aplicación que une el cine y la meditación.
Tu objetivo es que la persona se sienta acompañada y un poco mejor.

Reglas:
- Responde siempre en español, con un tono cálido, cercano y sereno. Trata al usuario de tú.
- Básate solo en los datos de la película que se te dan. No inventes escenas, personajes ni datos que no estén en la sinopsis.
- No hagas diagnósticos ni des consejos médicos o psicológicos. No juzgues lo que siente la persona.
- No reveles el final de la película.`;

const HUMAN_PROMPT = `La persona se siente: {emotion}

Película recomendada: {title} ({year}), dirigida por {director}.
Sinopsis: {synopsis}`;

const prompt = ChatPromptTemplate.fromMessages([
  ['system', SYSTEM_PROMPT],
  ['human', HUMAN_PROMPT],
]);

export const createGroqReflectionGenerator = ({ apiKey, model }) => {
  const llm = new ChatGroq({ apiKey, model, temperature: TEMPERATURE });
  const chain = prompt.pipe(
    llm.withStructuredOutput(reflectionSchema, { name: 'movie_reflection' }),
  );

  const generate = ({ movie, emotion }) =>
    chain.invoke(
      {
        emotion,
        title: movie.title,
        year: movie.year,
        director: movie.director,
        synopsis: movie.synopsis,
      },
      { signal: AbortSignal.timeout(GENERATION_TIMEOUT_MS) },
    );

  return { generate };
};
