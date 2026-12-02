import type { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  onEdit: () => void;
}

export function MovieCard({ movie, onEdit }: MovieCardProps) {
  return (
    <article className="movie-card">
      <h3 className="movie-card__title">
        {movie.title} <span className="movie-card__year">({movie.year})</span>
      </h3>
      <p className="movie-card__director">{movie.director}</p>
      <p className="movie-card__synopsis">{movie.synopsis}</p>
      <ul className="movie-card__emotions" aria-label="Emociones">
        {movie.emotions.map((emotion) => (
          <li key={emotion} className="emotion-tag">
            {emotion}
          </li>
        ))}
      </ul>
      <div className="movie-card__actions">
        <button type="button" className="button" onClick={onEdit}>
          Editar
        </button>
      </div>
    </article>
  );
}
