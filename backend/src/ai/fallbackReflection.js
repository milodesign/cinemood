// Respuesta alternativa controlada (REQ-IA): se usa si no hay clave de IA o si la IA falla.
// Es texto fijo con los datos de la película, así que nunca puede fallar.
export const buildFallbackReflection = ({ movie, emotion }) => ({
  explanation: `«${movie.title}» forma parte de nuestra selección para cuando te sientes ${emotion}. Su historia puede acompañarte y ofrecerte otra forma de mirar lo que estás viviendo.`,
  reflection:
    'Las emociones son como las escenas de una película: ninguna dura para siempre. Darte un momento para sentir lo que sientes, sin juzgarte, ya es una forma de cuidarte.',
  question: `Mientras ves «${movie.title}», ¿qué momento o personaje te recuerda a cómo te sientes hoy?`,
});
