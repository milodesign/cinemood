import type { Movie } from './movie';

export type ReflectionSource = 'ai' | 'fallback';

export interface Recommendation {
  emotion: string;
  movie: Movie;
  explanation: string;
  reflection: string;
  question: string;
  source: ReflectionSource;
}
