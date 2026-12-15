import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'link';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const BASE_CLASSES =
  'cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const BOX_CLASSES = 'rounded-lg border px-4 py-2';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: `${BOX_CLASSES} border-gold bg-gold font-semibold text-ink hover:bg-gold/85`,
  secondary: `${BOX_CLASSES} border-line text-cream hover:border-gold hover:text-gold`,
  danger: `${BOX_CLASSES} border-danger text-danger hover:bg-danger/10`,
  link: 'text-gold underline underline-offset-2 hover:text-cream',
};

// type="button" por defecto: evita que un botón dentro de un formulario lo envíe sin querer.
export function Button({
  variant = 'secondary',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}
