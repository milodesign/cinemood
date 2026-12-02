import { useState } from 'react';
import { MovieCard } from './MovieCard';
import { MovieForm } from './MovieForm';
import type { Movie, MovieInput } from '../types/movie';

interface MovieListItemProps {
  movie: Movie;
  onUpdate: (id: number, movieInput: MovieInput) => Promise<void>;
}

export function MovieListItem({ movie, onUpdate }: MovieListItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = async (movieInput: MovieInput) => {
    await onUpdate(movie.id, movieInput);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="movie-card movie-card--editing">
        <MovieForm
          initialMovie={movie}
          submitLabel="Guardar cambios"
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return <MovieCard movie={movie} onEdit={() => setIsEditing(true)} />;
}
