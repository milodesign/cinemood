import type { ReactNode } from 'react';
import type { Movie } from '../types/movie';
import { cardClass } from './ui/styles';

interface MovieCardProps {
  movie: Movie;
  actions?: ReactNode;
}

export function MovieCard({ movie, actions }: MovieCardProps) {
  return (
    <article className={cardClass}>
      <h3 className="text-lg font-semibold">
        {movie.title} <span className="font-normal text-muted">({movie.year})</span>
      </h3>
      <p className="mb-2 text-sm text-muted">{movie.director}</p>
      <p className="mb-3 text-sm leading-relaxed">{movie.synopsis}</p>
      <ul className="flex flex-wrap gap-1.5" aria-label="Emociones">
        {movie.emotions.map((emotion) => (
          <li
            key={emotion}
            className="rounded-full border border-gold px-2.5 py-0.5 text-xs text-gold"
          >
            {emotion}
          </li>
        ))}
      </ul>
      {actions && <div className="mt-auto flex flex-wrap justify-end gap-2 pt-4">{actions}</div>}
    </article>
  );
}
