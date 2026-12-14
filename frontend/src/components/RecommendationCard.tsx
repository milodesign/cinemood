import type { Recommendation } from '../types/recommendation';

interface RecommendationCardProps {
  recommendation: Recommendation;
  onRequestAnother: () => void;
}

export function RecommendationCard({ recommendation, onRequestAnother }: RecommendationCardProps) {
  const { movie, explanation, reflection, question, source } = recommendation;

  return (
    <article className="recommendation" aria-labelledby="recommendation-title">
      <p className="recommendation__eyebrow">Tu película para hoy</p>
      <h3 id="recommendation-title" className="recommendation__title">
        {movie.title} <span className="movie-card__year">({movie.year})</span>
      </h3>
      <p className="movie-card__director">{movie.director}</p>

      <section className="recommendation__block">
        <h4>Por qué esta película</h4>
        <p>{explanation}</p>
      </section>

      <section className="recommendation__block">
        <h4>Reflexión</h4>
        <p>{reflection}</p>
      </section>

      <section className="recommendation__block recommendation__question">
        <h4>Para pensar</h4>
        <p>{question}</p>
      </section>

      <footer className="recommendation__footer">
        {/* Transparencia: el usuario sabe si el texto lo ha escrito una IA. */}
        <span className="recommendation__source">
          {source === 'ai' ? 'Reflexión generada con IA' : 'Reflexión de CINEMOOD'}
        </span>
        <button type="button" className="button" onClick={onRequestAnother}>
          Otra recomendación
        </button>
      </footer>
    </article>
  );
}
