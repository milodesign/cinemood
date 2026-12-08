import jwt from 'jsonwebtoken';

export const createTokenService = ({ secret, expiresIn }) => {
  // `sub` (subject) es el nombre estándar de JWT para el identificador del usuario.
  const sign = ({ id, role }) => jwt.sign({ sub: String(id), role }, secret, { expiresIn });

  // Devuelve los datos del token, o null si es inválido, está manipulado o ha caducado.
  const verify = (token) => {
    try {
      const payload = jwt.verify(token, secret);
      return { userId: Number(payload.sub), role: payload.role };
    } catch {
      return null;
    }
  };

  return { sign, verify };
};
