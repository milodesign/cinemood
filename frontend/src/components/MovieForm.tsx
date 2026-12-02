import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { MovieInput } from '../types/movie';

// En el formulario todo es texto; se convierte a MovieInput solo al enviar.
interface MovieFormValues {
  title: string;
  year: string;
  director: string;
  synopsis: string;
  emotions: string;
}

interface MovieFormProps {
  initialMovie?: MovieInput;
  submitLabel: string;
  onSubmit: (movie: MovieInput) => Promise<void>;
  onCancel?: () => void;
}

const FIRST_FILM_YEAR = 1888;
const EMOTION_SEPARATOR = ',';

const EMPTY_FORM: MovieFormValues = {
  title: '',
  year: '',
  director: '',
  synopsis: '',
  emotions: '',
};

const toFormValues = (movie?: MovieInput): MovieFormValues =>
  movie
    ? {
        title: movie.title,
        year: String(movie.year),
        director: movie.director,
        synopsis: movie.synopsis,
        emotions: movie.emotions.join(`${EMOTION_SEPARATOR} `),
      }
    : EMPTY_FORM;

const toMovieInput = (values: MovieFormValues): MovieInput => ({
  title: values.title,
  year: Number(values.year),
  director: values.director,
  synopsis: values.synopsis,
  emotions: values.emotions
    .split(EMOTION_SEPARATOR)
    .map((emotion) => emotion.trim())
    .filter(Boolean),
});

export function MovieForm({ initialMovie, submitLabel, onSubmit, onCancel }: MovieFormProps) {
  const [values, setValues] = useState(() => toFormValues(initialMovie));
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await onSubmit(toMovieInput(values));
      setValues(toFormValues(initialMovie));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <label className="form-field">
        <span>Título</span>
        <input name="title" value={values.title} onChange={handleChange} required />
      </label>

      <label className="form-field">
        <span>Año</span>
        <input
          name="year"
          type="number"
          min={FIRST_FILM_YEAR}
          value={values.year}
          onChange={handleChange}
          required
        />
      </label>

      <label className="form-field">
        <span>Director</span>
        <input name="director" value={values.director} onChange={handleChange} required />
      </label>

      <label className="form-field form-field--full">
        <span>Sinopsis</span>
        <textarea name="synopsis" rows={3} value={values.synopsis} onChange={handleChange} required />
      </label>

      <label className="form-field form-field--full">
        <span>Emociones (separadas por comas)</span>
        <input
          name="emotions"
          placeholder="triste, ansioso"
          value={values.emotions}
          onChange={handleChange}
          required
        />
      </label>

      {error && (
        <p className="status status--error form-field--full" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions form-field--full">
        {onCancel && (
          <button type="button" className="button" onClick={onCancel} disabled={isSubmitting}>
            Cancelar
          </button>
        )}
        <button type="submit" className="button button--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
