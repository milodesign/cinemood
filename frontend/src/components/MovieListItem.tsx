import { useState } from 'react';
import { DeleteConfirmation } from './DeleteConfirmation';
import { MovieCard } from './MovieCard';
import { MovieForm } from './MovieForm';
import type { Movie, MovieInput } from '../types/movie';

// Un único modo evita estados imposibles, como "editando y borrando" a la vez.
type ItemMode = 'viewing' | 'editing' | 'confirmingDelete';

interface MovieListItemProps {
  movie: Movie;
  canManage: boolean;
  onUpdate: (id: number, movieInput: MovieInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export function MovieListItem({ movie, canManage, onUpdate, onDelete }: MovieListItemProps) {
  const [mode, setMode] = useState<ItemMode>('viewing');

  const showMovie = () => setMode('viewing');

  const handleUpdate = async (movieInput: MovieInput) => {
    await onUpdate(movie.id, movieInput);
    showMovie();
  };

  // Solo el ADMIN ve los botones. El backend también lo comprueba: ocultarlos no es la seguridad real.
  if (!canManage) return <MovieCard movie={movie} />;

  if (mode === 'editing') {
    return (
      <div className="movie-card movie-card--editing">
        <MovieForm
          initialMovie={movie}
          submitLabel="Guardar cambios"
          onSubmit={handleUpdate}
          onCancel={showMovie}
        />
      </div>
    );
  }

  const actions =
    mode === 'confirmingDelete' ? (
      <DeleteConfirmation
        itemName={movie.title}
        onConfirm={() => onDelete(movie.id)}
        onCancel={showMovie}
      />
    ) : (
      <>
        <button type="button" className="button" onClick={() => setMode('editing')}>
          Editar
        </button>
        <button
          type="button"
          className="button button--danger"
          onClick={() => setMode('confirmingDelete')}
        >
          Borrar
        </button>
      </>
    );

  return <MovieCard movie={movie} actions={actions} />;
}
