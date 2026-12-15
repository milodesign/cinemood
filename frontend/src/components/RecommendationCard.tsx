import type { ReactNode } from 'react';
import type { Recommendation } from '../types/recommendation';
import { Button } from './ui/Button';

interface RecommendationBlockProps {
  title: string;
  children: ReactNode;
  isHighlighted?: boolean;
}

function RecommendationBlock({ title, children, isHighlighted = false }: RecommendationBlockProps) {
  return (
    <section className="mt-4">
      <h4 className="mb-1 text-sm font-semibold text-muted">{title}</h4>
      <p className={isHighlighted ? 'italic text-gold' : 'leading-relaxed'}>{children}</p>
    </section>
  );
}

interface RecommendationCardProps {
  recommendation: Recommendation;
  onRequestAnother: () => void;
}

export function RecommendationCard({ recommendation, onRequestAnother }: RecommendationCardProps) {
  const { movie, explanation, reflection, question, source } = recommendation;

  return (
    <article
      className="mb-8 rounded-xl border border-gold bg-ink p-5 sm:p-6"
      aria-labelledby="recommendation-title"
    >
      <p className="mb-1 text-xs uppercase tracking-[0.15em] text-gold">Tu película para hoy</p>
      <h3 id="recommendation-title" className="text-2xl font-semibold">
        {movie.title} <span className="font-normal text-muted">({movie.year})</span>
      </h3>
      <p className="text-sm text-muted">{movie.director}</p>

      <RecommendationBlock title="Por qué esta película">{explanation}</RecommendationBlock>
      <RecommendationBlock title="Reflexión">{reflection}</RecommendationBlock>
      <RecommendationBlock title="Para pensar" isHighlighted>
        {question}
      </RecommendationBlock>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-4">
        {/* Transparencia: el usuario sabe si el texto lo ha escrito una IA. */}
        <span className="text-xs text-muted">
          {source === 'ai' ? 'Reflexión generada con IA' : 'Reflexión de CINEMOOD'}
        </span>
        <Button onClick={onRequestAnother}>Otra recomendación</Button>
      </footer>
    </article>
  );
}
