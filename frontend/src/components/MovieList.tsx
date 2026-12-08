import { MovieListItem } from './MovieListItem';
import type { Movie, MovieInput } from '../types/movie';

interface MovieListProps {
  movies: Movie[];
  canManage: boolean;
  onUpdate: (id: number, movieInput: MovieInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export function MovieList({ movies, canManage, onUpdate, onDelete }: MovieListProps) {
  if (movies.length === 0) {
    return <p className="status">Todavía no hay películas en el catálogo.</p>;
  }

  return (
    <ul className="movie-list">
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieListItem
            movie={movie}
            canManage={canManage}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
}
