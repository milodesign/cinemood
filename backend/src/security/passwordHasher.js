import bcrypt from 'bcrypt';

// Coste del hash: más rondas = más seguro pero más lento. 10 es el valor recomendado habitual.
const SALT_ROUNDS = 10;

export const passwordHasher = Object.freeze({
  hash: (password) => bcrypt.hash(password, SALT_ROUNDS),
  compare: (password, passwordHash) => bcrypt.compare(password, passwordHash),
});
